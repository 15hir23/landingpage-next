(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/BackgroundCanvas.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
;
var _this = ("TURBOPACK compile-time value", void 0);
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
var BackgroundCanvas = function() {
    _s();
    var canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BackgroundCanvas.useEffect": function() {
            var isPointInsidePentagon = function isPointInsidePentagon(point) {
                if (Math.abs(point.z) > pentagonHeight / 2) return false;
                var angle = -pentagonContainer.rotation;
                var cos = Math.cos(angle);
                var sin = Math.sin(angle);
                var localX = point.x * cos - point.y * sin;
                var localY = point.x * sin + point.y * cos;
                var inside = false;
                var vertices = pentagonContainer.vertices;
                for(var i = 0, j = vertices.length - 1; i < vertices.length; j = i++){
                    var xi = vertices[i].x, yi = vertices[i].y;
                    var xj = vertices[j].x, yj = vertices[j].y;
                    var intersect = yi > localY !== yj > localY && localX < (xj - xi) * (localY - yi) / (yj - yi) + xi;
                    if (intersect) inside = !inside;
                }
                return inside;
            };
            var lineIntersectsPentagon = function lineIntersectsPentagon(p1, p2) {
                if (isPointInsidePentagon(p1) || isPointInsidePentagon(p2)) return true;
                var steps = 30;
                for(var i = 1; i < steps; i++){
                    var t = i / steps;
                    var point = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]().lerpVectors(p1, p2, t);
                    if (isPointInsidePentagon(point)) return true;
                }
                var lineDir = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]().subVectors(p2, p1).normalize();
                var toCenter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]().subVectors(pentagonContainer.center, p1);
                var projection = toCenter.dot(lineDir);
                var closestPoint = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]().copy(p1).add(lineDir.multiplyScalar(Math.max(0, Math.min(projection, p1.distanceTo(p2)))));
                if (isPointInsidePentagon(closestPoint)) return true;
                return false;
            };
            var updateConnections = function updateConnections() {
                connections.forEach({
                    "BackgroundCanvas.useEffect.updateConnections": function(conn) {
                        return scene.remove(conn);
                    }
                }["BackgroundCanvas.useEffect.updateConnections"]);
                connections.length = 0;
                var maxDistance = 3.0;
                for(var i = 0; i < nodes.length; i++){
                    var connectionsCount = 0;
                    if (isPointInsidePentagon(nodes[i].position)) continue;
                    for(var j = i + 1; j < nodes.length; j++){
                        if (connectionsCount >= 6) break;
                        if (isPointInsidePentagon(nodes[j].position)) continue;
                        var distance = nodes[i].position.distanceTo(nodes[j].position);
                        if (distance < maxDistance) {
                            if (!lineIntersectsPentagon(nodes[i].position, nodes[j].position)) {
                                var geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]().setFromPoints([
                                    nodes[i].position,
                                    nodes[j].position
                                ]);
                                var avgZ = (nodes[i].position.z + nodes[j].position.z) / 2;
                                var depthOpacity = avgZ > -3 ? Math.max(0.15, Math.min(0.3, (avgZ + 5) / 8)) : Math.max(0.06, Math.min(0.18, (avgZ + 12) / 12));
                                var lineMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                                    color: 0x444444,
                                    transparent: true,
                                    opacity: depthOpacity
                                });
                                var line = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"](geometry, lineMaterial);
                                line.renderOrder = 0;
                                connections.push(line);
                                scene.add(line);
                                connectionsCount++;
                            }
                        }
                    }
                }
            };
            if (!canvasRef.current) return;
            var scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            var camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](75, window.innerWidth / window.innerHeight, 0.1, 1000);
            var renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WebGLRenderer"]({
                canvas: canvasRef.current,
                antialias: true
            });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            renderer.sortObjects = true;
            scene.background = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0x000000);
            scene.fog = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fog"](0x000000, 8, 20);
            camera.position.z = 5;
            var ambientLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AmbientLight"](0x404040, 2);
            scene.add(ambientLight);
            var directionalLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xffffff, 1);
            directionalLight.position.set(0, 10, 5);
            scene.add(directionalLight);
            // Torus Knot
            var geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusKnotGeometry"](1.5, 0.4, 100, 16);
            var material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhongMaterial"]({
                color: 0x2a2a2a,
                emissive: 0x111111,
                specular: 0x444444,
                shininess: 40,
                wireframe: true,
                transparent: true,
                opacity: 0.35
            });
            var torusKnot = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](geometry, material);
            torusKnot.renderOrder = 1;
            scene.add(torusKnot);
            // Pentagonal Container
            var pentagonRadius = 3.5;
            var pentagonHeight = 8;
            var pentagonVertices = [];
            for(var i = 0; i < 5; i++){
                var angle = i * Math.PI * 2 / 5 - Math.PI / 2;
                pentagonVertices.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](Math.cos(angle) * pentagonRadius, Math.sin(angle) * pentagonRadius, 0));
            }
            var pentagonContainer = {
                vertices: pentagonVertices,
                center: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0, 0),
                height: pentagonHeight,
                radius: pentagonRadius,
                rotation: 0
            };
            var pentagonShape = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Shape"]();
            pentagonShape.moveTo(pentagonVertices[0].x, pentagonVertices[0].y);
            for(var i1 = 1; i1 < pentagonVertices.length; i1++){
                pentagonShape.lineTo(pentagonVertices[i1].x, pentagonVertices[i1].y);
            }
            pentagonShape.lineTo(pentagonVertices[0].x, pentagonVertices[0].y);
            var pentagonGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShapeGeometry"](pentagonShape);
            var pentagonMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0x000000,
                transparent: true,
                opacity: 0.95,
                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
            });
            var pentagonMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](pentagonGeometry, pentagonMaterial);
            pentagonMesh.renderOrder = -10;
            scene.add(pentagonMesh);
            // Stars
            var starGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            var starMaterial = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointsMaterial"]({
                color: 0xcccccc,
                size: 0.05,
                sizeAttenuation: true,
                transparent: true,
                opacity: 0.6
            });
            var starVertices = [];
            for(var i2 = 0; i2 < 5000; i2++){
                starVertices.push((Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200);
            }
            starGeometry.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](starVertices, 3));
            var stars = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Points"](starGeometry, starMaterial);
            stars.renderOrder = -2;
            scene.add(stars);
            // Nodes
            var nodeCount = 250;
            var nodes = [];
            var connections = [];
            for(var i3 = 0; i3 < nodeCount; i3++){
                var validPosition = false;
                var attempts = 0;
                var node = void 0;
                while(!validPosition && attempts < 50){
                    var radius = 3 + Math.random() * 8;
                    var theta = Math.random() * Math.PI * 2;
                    var phi = Math.random() * Math.PI;
                    var testPosition = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](radius * Math.sin(phi) * Math.cos(theta), radius * Math.sin(phi) * Math.sin(theta), radius * Math.cos(phi) - 3);
                    if (!isPointInsidePentagon(testPosition)) {
                        validPosition = true;
                        node = {
                            position: testPosition,
                            velocity: {
                                x: (Math.random() - 0.5) * 0.0015,
                                y: (Math.random() - 0.5) * 0.0015,
                                z: (Math.random() - 0.5) * 0.002
                            }
                        };
                    }
                    attempts++;
                }
                if (validPosition) nodes.push(node);
            }
            var mouseX = 0;
            var mouseY = 0;
            var targetRotationX = 0;
            var targetRotationY = 0;
            var handleMouseMove = {
                "BackgroundCanvas.useEffect.handleMouseMove": function(event) {
                    mouseX = event.clientX / window.innerWidth * 2 - 1;
                    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
                    targetRotationX = mouseY * 0.1;
                    targetRotationY = mouseX * 0.1;
                }
            }["BackgroundCanvas.useEffect.handleMouseMove"];
            document.addEventListener('mousemove', handleMouseMove);
            var frame = 0;
            var animationId;
            function animate() {
                animationId = requestAnimationFrame(animate);
                frame++;
                torusKnot.rotation.x += 0.001;
                torusKnot.rotation.y += 0.002;
                pentagonContainer.rotation += 0.002;
                pentagonMesh.rotation.z = pentagonContainer.rotation;
                torusKnot.rotation.x += (targetRotationX - torusKnot.rotation.x) * 0.02;
                torusKnot.rotation.y += (targetRotationY - torusKnot.rotation.y) * 0.02;
                stars.rotation.y += 0.0001;
                nodes.forEach({
                    "BackgroundCanvas.useEffect.animate": function(node, index) {
                        node.position.x += node.velocity.x;
                        node.position.y += node.velocity.y;
                        node.position.z += node.velocity.z;
                        var wavePhase = frame * 0.008 + index * 0.05;
                        node.position.z += Math.sin(wavePhase) * 0.008;
                        node.position.x += Math.cos(wavePhase * 0.5) * 0.002;
                        node.position.y += Math.sin(wavePhase * 0.5) * 0.002;
                        if (isPointInsidePentagon(node.position)) {
                            var direction = node.position.clone().normalize();
                            var pushDistance = pentagonRadius + 0.5;
                            node.position.copy(direction.multiplyScalar(pushDistance));
                            node.velocity.x *= -1.2;
                            node.velocity.y *= -1.2;
                            node.velocity.z *= -1.2;
                        }
                        if (Math.abs(node.position.x) > 12) node.velocity.x *= -1;
                        if (Math.abs(node.position.y) > 12) node.velocity.y *= -1;
                        if (node.position.z > 3) {
                            node.position.z = 3;
                            node.velocity.z *= -1;
                        }
                        if (node.position.z < -12) {
                            node.position.z = -12;
                            node.velocity.z *= -1;
                        }
                    }
                }["BackgroundCanvas.useEffect.animate"]);
                if (frame % 4 === 0) updateConnections();
                camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.02;
                camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.02;
                camera.lookAt(scene.position);
                renderer.render(scene, camera);
            }
            animate();
            updateConnections();
            var handleResize = {
                "BackgroundCanvas.useEffect.handleResize": function() {
                    camera.aspect = window.innerWidth / window.innerHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(window.innerWidth, window.innerHeight);
                }
            }["BackgroundCanvas.useEffect.handleResize"];
            window.addEventListener('resize', handleResize);
            return ({
                "BackgroundCanvas.useEffect": function() {
                    cancelAnimationFrame(animationId);
                    window.removeEventListener('resize', handleResize);
                    document.removeEventListener('mousemove', handleMouseMove);
                    renderer.dispose();
                }
            })["BackgroundCanvas.useEffect"];
        }
    }["BackgroundCanvas.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        id: "three-canvas"
    }, void 0, false, {
        fileName: "[project]/src/components/BackgroundCanvas.js",
        lineNumber: 286,
        columnNumber: 12
    }, _this);
};
_s(BackgroundCanvas, "UJgi7ynoup7eqypjnwyX/s32POg=");
_c = BackgroundCanvas;
const __TURBOPACK__default__export__ = BackgroundCanvas;
var _c;
__turbopack_context__.k.register(_c, "BackgroundCanvas");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/BackgroundCanvas.js [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/BackgroundCanvas.js [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=src_components_BackgroundCanvas_7c8fd08a.js.map