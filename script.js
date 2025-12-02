const container = document.querySelector('#container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({antialias: true});

renderer.setSize(window.innerWidth, window.innerHeight);
container.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.screenSpacePanning = false;
controls.dampingFactor = 0.05;
controls.minDistance = 1;
controls.maxDistance = 800;

const ambientlight = new THREE.AmbientLight(0x333333);
scene.add(ambientlight);

const pointLight = new THREE.PointLight(0xffffff, 2, 1000);
scene.add(pointLight);

camera.position.set(0, 50, 50);

const systemObjects = [];
const sunData ={size:10 , color: 0xffa500, distance:0, speed:0, name:'Sun', material:'basic'};

const planetsData = [
    {size:0.8, color:0xaaaaaa, distance:20, speed:0.03, name:'Mercury', orbitGroup: new THREE.Object3D()},
    {size:1.2, color:0xff900, distance:30, speed:0.025, name:'Venus', orbitGroup: new THREE.Object3D()},
    {size:1.4, color:0x0077ff, distance:40, speed:0.02, name:'Earth', orbitGroup: new THREE.Object3D()},
    {size:1, color:0xff3300, distance:50, speed:0.015, name:'Mars', orbitGroup: new THREE.Object3D()},
    {size:4, color:0xccaa77, distance:80, speed:0.009, name:'Jupiter', orbitGroup: new THREE.Object3D()},
    {size:3, color:0xddeedd, distance:120, speed:0.007, name:'Saturn', orbitGroup: new THREE.Object3D()},
    {size:2.5, color:0x81daeb, distance:150, speed:0.004, name:'Uranus', orbitGroup: new THREE.Object3D()},
    {size:2.3, color:0x3366ff, distance:180, speed:0.002, name:'Neptune', orbitGroup: new THREE.Object3D()},
];

function createSphere(data){
    const geometry = new THREE.SphereGeometry(data.size, 32, 32);
    let material;

    if(data.material === 'basic'){
        material = new THREE.MeshBasicMaterial({color: data.color});
    } else{
        material = new THREE.MeshLambertMaterial({color:data.color});
    }

    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData = {name:data.name, distance:data.distance};
    return mesh;
}

const sun = createSphere(sunData);
pointLight.position.copy(sun.position);
systemObjects.push(sun);
scene.add(sun);

planetsData.forEach(data => {
    const planet = createSphere(data);
    planet.position.x = data.distance;

    const orbitGroup = new THREE.Object3D();
    orbitGroup.add(planet);
    scene.add(orbitGroup);

    data.mesh = planet;
    data.orbitGroup = orbitGroup;
    systemObjects.push(planet);

    const orbitGeometry = new THREE.RingGeometry(data.distance - 0.1, data.distance + 0.1, 128);
    const orbitMaterial = new THREE.MeshBasicMaterial({ color: 0x333333, side: THREE.DoubleSide });
    const orbitMesh = new THREE.Mesh(orbitGeometry, orbitMaterial);
    orbitMesh.rotation.x = Math.PI / 2;
    scene.add(orbitMesh);
});

function animate(){
    requestAnimationFrame(animate);

    planetsData.forEach(data =>{
        if(data.orbitGroup){
            data.orbitGroup.rotation.y += data.speed;
        }
    });

    sun.rotation.y += 0.001;
    controls.update();
    renderer.render(scene, camera);
}

function onWindowResize(){
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

window.addEventListener('resize', onWindowResize);

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function onPlanetClick(event){
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const interactiveObjects = systemObjects.filter(obj => obj.userData.name !== 'Sun');
    const intersects = raycaster.intersectObjects(interactiveObjects);
    const infopanel = document.getElementById('current-planet');

    if(intersects.length > 0){
        const hit = intersects[0].object;
        const planetName = hit.userData.name;
        const planetData = planetsData.find(d => d.name === planetName);

        infopanel.innerHTML = `
        <h2 class="text-xl font-bold text-blue-300">${planetName}</h2>
            <p class="text-sm text-gray-400">
                Average Distance: ${planetData.distance * 10} million km (Relative)
            </p>
            <p class="text-sm text-gray-400">
                Orbital Speed: ${planetData.speed * 50} km/s (Relative)
            </p>
        `;
    } else{
        infopanel.innerHTML = `
        <h2 class="text-xl font-bold text-yellow-400">Sun</h2>
        <p class="text-sm text-gray-400">
            The center of our solar system, powering all orbits. <a href="/information/information.html">You can get more information from here.</a>
        </p>`;
    }
}

renderer.domElement.addEventListener('click', onPlanetClick, false);

window.onload = function (){
    animate();
}
