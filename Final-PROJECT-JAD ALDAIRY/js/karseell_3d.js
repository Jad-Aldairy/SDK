import * as THREE from 'three';

// 1. Scene Setup
const scene = new THREE.Scene();
/* Fog for depth blending if needed */
// scene.fog = new THREE.FogExp2(0x000000, 0.002);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 12;

const canvas = document.querySelector('#bg-canvas');
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 2. Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffd700, 2.0); // Gold-ish light
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

const rimLight = new THREE.DirectionalLight(0x4b3621, 2.0); // Brown rim
rimLight.position.set(-5, 3, -5);
scene.add(rimLight);

// 3. Object Creation (The Jar)
// Using basic Cylinder for now. Ideally, we load a GLTF model, but we'll map the texture.
// The image uploaded is likely just a front view. We will map it around a cylinder.
// NOTE: Mapping a flat photo to a cylinder perfectly requiresUV mapping or specific texture preparation.
// We'll try a simple mapping first.

const geometry = new THREE.CylinderGeometry(2.5, 2.5, 3.5, 64);

// Load Texture
const textureLoader = new THREE.TextureLoader();
// Using the "front" image for the side of the cylinder. 
// We might need to repeat it or clamp it if it doesn't wrap well.
const jarTexture = textureLoader.load('asset/karseell_jar_texture.jpg');
jarTexture.colorSpace = THREE.SRGBColorSpace;

// Material
// We use an array of materials to texture only the side, and give the top/bottom a solid color.
const sideMaterial = new THREE.MeshStandardMaterial({ 
    map: jarTexture,
    roughness: 0.4,
    metalness: 0.3
});

const topBottomMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x2a1a0a, // Dark Brown plastic/lid color
    roughness: 0.2,
    metalness: 0.5
});

const materials = [
    sideMaterial, // Side
    topBottomMaterial, // Top
    topBottomMaterial // Bottom
];

const jar = new THREE.Mesh(geometry, materials);
jar.rotation.y = -Math.PI / 2; // Adjust initial rotation to face camera if needed
scene.add(jar);

// 4. Mouse Interaction
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX);
    mouseY = (event.clientY - windowHalfY);
});

// 5. Scroll Interaction
const featureSection = document.querySelector('.feature-section');
const glassCard = document.querySelector('.glass-card');

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Smooth Mouse Rotation (Parallax)
    targetX = mouseX * 0.001;
    targetY = mouseY * 0.001;

    // Base Floating Animation
    jar.position.y = Math.sin(elapsedTime * 0.5) * 0.2;

    // Apply rotation smoothing
    jar.rotation.y += 0.05 * (targetX - jar.rotation.y);
    jar.rotation.x += 0.05 * (targetY - jar.rotation.x);
    
    // Constant slow spin
    // jar.rotation.y += 0.002; 

    // Scroll Logic
    const scrollY = window.scrollY;
    
    // Move jar to the left as we scroll down to make room for text
    // Easing the position change based on scroll
    const scrollPercent = scrollY / (document.body.scrollHeight - window.innerHeight);
    
    if (scrollY > 50) {
        jar.position.x = THREE.MathUtils.lerp(jar.position.x, -4, 0.05);
        jar.rotation.z = THREE.MathUtils.lerp(jar.rotation.z, 0.2, 0.05); // Tilt
        
        // Trigger UI animation
        if(glassCard) glassCard.classList.add('visible');
    } else {
        jar.position.x = THREE.MathUtils.lerp(jar.position.x, 0, 0.05);
        jar.rotation.z = THREE.MathUtils.lerp(jar.rotation.z, 0, 0.05);
        
        if(glassCard) glassCard.classList.remove('visible');
    }

    renderer.render(scene, camera);
}

animate();

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
