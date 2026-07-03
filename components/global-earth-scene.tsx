"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function GlobalEarthScene({ highlightedCountry = "Malta" }: { highlightedCountry?: string }) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const width = mount.clientWidth || 400
    const height = mount.clientHeight || 400

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.z = 10

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    mount.innerHTML = ""
    mount.appendChild(renderer.domElement)

    // Glowing wireframe Earth sphere
    const globeGroup = new THREE.Group()
    scene.add(globeGroup)

    const sphereGeom = new THREE.SphereGeometry(3.2, 32, 32)
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    })
    const globeWireframe = new THREE.Mesh(sphereGeom, wireframeMat)
    globeGroup.add(globeWireframe)

    // Global particles constellation
    const particleCount = 450
    const pointGeometry = new THREE.BufferGeometry()
    const pointPositions = new Float32Array(particleCount * 3)
    const pointColors = new Float32Array(particleCount * 3)

    const colorCyan = new THREE.Color("#00D4FF")
    const colorPurple = new THREE.Color("#8B5CF6")

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const r = 3.2 + Math.random() * 0.5

      pointPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pointPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pointPositions[i * 3 + 2] = r * Math.cos(phi)

      const chosenColor = Math.random() > 0.5 ? colorCyan : colorPurple
      pointColors[i * 3] = chosenColor.r
      pointColors[i * 3 + 1] = chosenColor.g
      pointColors[i * 3 + 2] = chosenColor.b
    }

    pointGeometry.setAttribute("position", new THREE.BufferAttribute(pointPositions, 3))
    pointGeometry.setAttribute("color", new THREE.BufferAttribute(pointColors, 3))

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    })

    const particleSystem = new THREE.Points(pointGeometry, particleMaterial)
    globeGroup.add(particleSystem)

    // Coordinates for target hubs on the globe
    const nodes: Record<string, THREE.Vector3> = {
      Malta: new THREE.Vector3(0, -0.3, 3.2),
      Spain: new THREE.Vector3(-1.5, 0.5, 2.7),
      Slovakia: new THREE.Vector3(1.2, 1.4, 2.6),
    }

    Object.keys(nodes).forEach((key) => {
      const isTarget = key === highlightedCountry
      const nodeG = new THREE.SphereGeometry(isTarget ? 0.14 : 0.09, 16, 16)
      const nodeM = new THREE.MeshBasicMaterial({
        color: isTarget ? 0x8b5cf6 : 0x00d4ff,
        transparent: true,
        opacity: 0.9,
      })
      const mesh = new THREE.Mesh(nodeG, nodeM)
      mesh.position.copy(nodes[key])
      globeGroup.add(mesh)
    })

    // Airplanes & curved flight paths
    type Plane = {
      group: THREE.Group
      curve: THREE.CatmullRomCurve3
      progress: number
      speed: number
    }
    const planes: Plane[] = []

    const makeFlightPath = (startVec: THREE.Vector3, endVec: THREE.Vector3, altitude = 0.8) => {
      const points: THREE.Vector3[] = []
      const steps = 30
      for (let i = 0; i <= steps; i++) {
        const t = i / steps
        const p = new THREE.Vector3().lerpVectors(startVec, endVec, t)
        const arc = Math.sin(t * Math.PI) * altitude
        p.normalize().multiplyScalar(3.2 + arc)
        points.push(p)
      }
      return new THREE.CatmullRomCurve3(points)
    }

    const routesConfig = [
      { start: new THREE.Vector3(-2.8, 1.2, 1.0), end: nodes.Malta, speed: 0.002, color: 0x00d4ff },
      { start: new THREE.Vector3(2.5, -0.8, 1.5), end: nodes.Malta, speed: 0.0015, color: 0x8b5cf6 },
      { start: new THREE.Vector3(-0.8, 2.8, 0.8), end: nodes.Malta, speed: 0.0025, color: 0x00d4ff },
      { start: new THREE.Vector3(0.2, -2.5, 1.5), end: nodes.Malta, speed: 0.003, color: 0x8b5cf6 },
      { start: new THREE.Vector3(1.8, 1.8, -1.8), end: nodes.Malta, speed: 0.0012, color: 0x00d4ff },
    ]

    routesConfig.forEach((route) => {
      const curve = makeFlightPath(route.start, route.end)

      const pathPoints = curve.getPoints(50)
      const pathGeom = new THREE.BufferGeometry().setFromPoints(pathPoints)
      const pathMat = new THREE.LineBasicMaterial({
        color: route.color,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
      })
      const pathLine = new THREE.Line(pathGeom, pathMat)
      globeGroup.add(pathLine)

      const planeGroup = new THREE.Group()

      const fuseGeom = new THREE.ConeGeometry(0.04, 0.16, 4)
      fuseGeom.rotateX(Math.PI / 2)
      const fuseMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
      const fuse = new THREE.Mesh(fuseGeom, fuseMat)
      planeGroup.add(fuse)

      const wingGeom = new THREE.BoxGeometry(0.18, 0.01, 0.05)
      const wing = new THREE.Mesh(wingGeom, fuseMat)
      planeGroup.add(wing)

      const trailGeom = new THREE.SphereGeometry(0.02, 8, 8)
      const trailMat = new THREE.MeshBasicMaterial({ color: route.color })
      const trail = new THREE.Mesh(trailGeom, trailMat)
      trail.position.z = 0.09
      planeGroup.add(trail)

      globeGroup.add(planeGroup)

      planes.push({
        group: planeGroup,
        curve,
        progress: Math.random(),
        speed: route.speed,
      })
    })

    // Mouse reactivity
    let mouseX = 0
    let mouseY = 0
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - width / 2) / 300
      mouseY = (e.clientY - height / 2) / 300
    }
    window.addEventListener("mousemove", onMouseMove)

    let animTime = 0
    let frameId = 0
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      animTime += 0.008

      globeGroup.rotation.y = animTime * 0.2
      globeGroup.rotation.x = 0.1

      planes.forEach((p) => {
        p.progress += p.speed
        if (p.progress > 1) p.progress = 0

        const currentPos = p.curve.getPointAt(p.progress)
        p.group.position.copy(currentPos)

        const tangent = p.curve.getTangentAt(p.progress).normalize()
        const targetLook = new THREE.Vector3().addVectors(currentPos, tangent)
        p.group.lookAt(targetLook)
      })

      camera.position.x += (mouseX - camera.position.x) * 0.05
      camera.position.y += (-mouseY - camera.position.y) * 0.05
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!mount) return
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("resize", handleResize)
      renderer.dispose()
      if (mount) mount.innerHTML = ""
    }
  }, [highlightedCountry])

  return <div ref={mountRef} className="w-full h-full min-h-[350px] lg:min-h-[500px]" />
}
