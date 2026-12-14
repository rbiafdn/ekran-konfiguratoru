import{a as e,t}from"./react-DK-MTtD8.js";import{M as n,j as r}from"./index-DIKxQbly.js";import{$ as i,An as a,At as o,C as s,CabinetGrid as c,Dt as l,Fn as u,L as d,Ot as f,Tn as p,U as m,W as h,_ as g,_n as _,a as v,d as y,fn as ee,gt as te,ht as ne,i as re,jn as b,kn as x,kt as S,n as C,o as w,pt as T,q as E,r as D,rn as O,s as ie,t as ae}from"./Scene3D-B2X4wJ3R.js";var k=e(t()),A=e(n()),j=new a,M=new a,N=new a,P=new x;function oe(e,t,n){let r=j.setFromMatrixPosition(e.matrixWorld);r.project(t);let i=n.width/2,a=n.height/2;return[r.x*i+i,-(r.y*a)+a]}function F(e,t){let n=j.setFromMatrixPosition(e.matrixWorld),r=M.setFromMatrixPosition(t.matrixWorld),i=n.sub(r),a=t.getWorldDirection(N);return i.angleTo(a)>Math.PI/2}function I(e,t,n,r){let i=j.setFromMatrixPosition(e.matrixWorld),a=i.clone();a.project(t),P.set(a.x,a.y),n.setFromCamera(P,t);let o=n.intersectObjects(r,!0);if(o.length){let e=o[0].distance;return i.distanceTo(n.ray.origin)<e}return!0}function se(e,t){if(t instanceof l)return t.zoom;if(t instanceof f){let n=j.setFromMatrixPosition(e.matrixWorld),r=M.setFromMatrixPosition(t.matrixWorld),i=t.fov*Math.PI/180,a=n.distanceTo(r);return 1/(2*Math.tan(i/2)*a)}return 1}function ce(e,t,n){if(t instanceof f||t instanceof l){let r=j.setFromMatrixPosition(e.matrixWorld),i=M.setFromMatrixPosition(t.matrixWorld),a=r.distanceTo(i),o=(n[1]-n[0])/(t.far-t.near),s=n[1]-o*t.far;return Math.round(o*a+s)}}var L=e=>Math.abs(e)<1e-10?0:e;function R(e,t,n=``){let r=`matrix3d(`;for(let n=0;n!==16;n++)r+=L(t[n]*e.elements[n])+(n===15?`)`:`,`);return n+r}var le=(e=>t=>R(t,e))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),ue=(e=>(t,n)=>R(t,e(n),`translate(-50%,-50%)`))(e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1]);function de(e){return e&&typeof e==`object`&&`current`in e}var z=k.forwardRef(({children:e,eps:t=.001,style:n,className:r,prepend:i,center:o,fullscreen:s,portal:c,distanceFactor:l,sprite:u=!1,transform:d=!1,occlude:f,onOcclude:p,castShadow:m,receiveShadow:h,material:g,geometry:_,zIndexRange:v=[16777271,0],calculatePosition:y=oe,as:ee=`div`,wrapperClass:te,pointerEvents:ne=`auto`,...b},x)=>{let{gl:S,camera:C,scene:T,size:E,raycaster:D,events:O,viewport:ae}=ie(),[j]=k.useState(()=>document.createElement(ee)),M=k.useRef(null),N=k.useRef(null),P=k.useRef(0),R=k.useRef([0,0]),z=k.useRef(null),fe=k.useRef(null),B=c?.current||O.connected||S.domElement.parentNode,V=k.useRef(null),H=k.useRef(!1),U=k.useMemo(()=>f&&f!==`blending`||Array.isArray(f)&&f.length&&de(f[0]),[f]);k.useLayoutEffect(()=>{let e=S.domElement;f&&f===`blending`?(e.style.zIndex=`${Math.floor(v[0]/2)}`,e.style.position=`absolute`,e.style.pointerEvents=`none`):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[f]),k.useLayoutEffect(()=>{if(N.current){let e=M.current=A.createRoot(j);if(T.updateMatrixWorld(),d)j.style.cssText=`position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;`;else{let e=y(N.current,C,E);j.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return B&&(i?B.prepend(j):B.appendChild(j)),()=>{B&&B.removeChild(j),e.unmount()}}},[B,d]),k.useLayoutEffect(()=>{te&&(j.className=te)},[te]);let pe=k.useMemo(()=>d?{position:`absolute`,top:0,left:0,width:E.width,height:E.height,transformStyle:`preserve-3d`,pointerEvents:`none`}:{position:`absolute`,transform:o?`translate3d(-50%,-50%,0)`:`none`,...s&&{top:-E.height/2,left:-E.width/2,width:E.width,height:E.height},...n},[n,o,s,E,d]),me=k.useMemo(()=>({position:`absolute`,pointerEvents:ne}),[ne]);k.useLayoutEffect(()=>{if(H.current=!1,d){var t;(t=M.current)==null||t.render(k.createElement(`div`,{ref:z,style:pe},k.createElement(`div`,{ref:fe,style:me},k.createElement(`div`,{ref:x,className:r,style:n,children:e}))))}else{var i;(i=M.current)==null||i.render(k.createElement(`div`,{ref:x,style:pe,className:r,children:e}))}});let W=k.useRef(!0);w(e=>{if(N.current){C.updateMatrixWorld(),N.current.updateWorldMatrix(!0,!1);let e=d?R.current:y(N.current,C,E);if(d||Math.abs(P.current-C.zoom)>t||Math.abs(R.current[0]-e[0])>t||Math.abs(R.current[1]-e[1])>t){let t=F(N.current,C),n=!1;U&&(Array.isArray(f)?n=f.map(e=>e.current):f!==`blending`&&(n=[T]));let r=W.current;if(n){let e=I(N.current,C,D,n);W.current=e&&!t}else W.current=!t;r!==W.current&&(p?p(!W.current):j.style.display=W.current?`block`:`none`);let i=Math.floor(v[0]/2),a=f?U?[v[0],i]:[i-1,0]:v;if(j.style.zIndex=`${ce(N.current,C,a)}`,d){let[e,t]=[E.width/2,E.height/2],n=C.projectionMatrix.elements[5]*t,{isOrthographicCamera:r,top:i,left:a,bottom:o,right:s}=C,c=le(C.matrixWorldInverse),d=r?`scale(${n})translate(${L(-(s+a)/2)}px,${L((i+o)/2)}px)`:`translateZ(${n}px)`,f=N.current.matrixWorld;u&&(f=C.matrixWorldInverse.clone().transpose().copyPosition(f).scale(N.current.scale),f.elements[3]=f.elements[7]=f.elements[11]=0,f.elements[15]=1),j.style.width=E.width+`px`,j.style.height=E.height+`px`,j.style.perspective=r?``:`${n}px`,z.current&&fe.current&&(z.current.style.transform=`${d}${c}translate(${e}px,${t}px)`,fe.current.style.transform=ue(f,1/((l||10)/400)))}else{let t=l===void 0?1:se(N.current,C)*l;j.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}R.current=e,P.current=C.zoom}}if(!U&&V.current&&!H.current){if(d){if(z.current){let e=z.current.children[0];if(e!=null&&e.clientWidth&&e!=null&&e.clientHeight){let{isOrthographicCamera:t}=C;if(t||_)b.scale&&(Array.isArray(b.scale)?b.scale instanceof a?V.current.scale.copy(b.scale.clone().divideScalar(1)):V.current.scale.set(1/b.scale[0],1/b.scale[1],1/b.scale[2]):V.current.scale.setScalar(1/b.scale));else{let t=(l||10)/400,n=e.clientWidth*t,r=e.clientHeight*t;V.current.scale.set(n,r,1)}H.current=!0}}}else{let t=j.children[0];if(t!=null&&t.clientWidth&&t!=null&&t.clientHeight){let e=1/ae.factor,n=t.clientWidth*e,r=t.clientHeight*e;V.current.scale.set(n,r,1),H.current=!0}V.current.lookAt(e.camera.position)}}});let he=k.useMemo(()=>({vertexShader:d?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[d]);return k.createElement(`group`,re({},b,{ref:N}),f&&!U&&k.createElement(`mesh`,{castShadow:m,receiveShadow:h,ref:V},_||k.createElement(`planeGeometry`,null),g||k.createElement(`shaderMaterial`,{side:2,vertexShader:he.vertexShader,fragmentShader:he.fragmentShader})))}),fe=D>=125?`uv1`:`uv2`,B=new g,V=new a,H=class extends m{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new d([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new d([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new h(t,6,1);return this.setAttribute(`instanceStart`,new E(n,3,0)),this.setAttribute(`instanceEnd`,new E(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new h(n,t*2,1);return this.setAttribute(`instanceColorStart`,new E(r,t,0)),this.setAttribute(`instanceColorEnd`,new E(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new u(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new g);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),B.setFromBufferAttribute(t),this.boundingBox.union(B))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)V.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(V)),V.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(V));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},U=class extends H{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},pe=class extends ee{constructor(e){super({type:`LineMaterial`,uniforms:p.clone(p.merge([y.common,y.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new x(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${D>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},me=new b,W=new a,he=new a,G=new b,K=new b,q=new b,ge=new a,_e=new ne,J=new i,ve=new a,ye=new g,be=new _,Y=new b,X,xe;function Se(e,t,n){return Y.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Y.multiplyScalar(1/Y.w),Y.x=xe/n.width,Y.y=xe/n.height,Y.applyMatrix4(e.projectionMatrixInverse),Y.multiplyScalar(1/Y.w),Math.abs(Math.max(Y.x,Y.y))}function Ce(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,o=r.attributes.instanceEnd,s=Math.min(r.instanceCount,i.count);for(let r=0,c=s;r<c;r++){J.start.fromBufferAttribute(i,r),J.end.fromBufferAttribute(o,r),J.applyMatrix4(n);let s=new a,c=new a;X.distanceSqToSegment(J.start,J.end,c,s),c.distanceTo(s)<xe*.5&&t.push({point:c,pointOnLine:s,distance:X.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,[fe]:null})}}function we(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,o=e.matrixWorld,s=e.geometry,c=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,c.count),d=-t.near;X.at(1,q),q.w=1,q.applyMatrix4(t.matrixWorldInverse),q.applyMatrix4(r),q.multiplyScalar(1/q.w),q.x*=i.x/2,q.y*=i.y/2,q.z=0,ge.copy(q),_e.multiplyMatrices(t.matrixWorldInverse,o);for(let t=0,s=u;t<s;t++){if(G.fromBufferAttribute(c,t),K.fromBufferAttribute(l,t),G.w=1,K.w=1,G.applyMatrix4(_e),K.applyMatrix4(_e),G.z>d&&K.z>d)continue;if(G.z>d){let e=G.z-K.z,t=(G.z-d)/e;G.lerp(K,t)}else if(K.z>d){let e=K.z-G.z,t=(K.z-d)/e;K.lerp(G,t)}G.applyMatrix4(r),K.applyMatrix4(r),G.multiplyScalar(1/G.w),K.multiplyScalar(1/K.w),G.x*=i.x/2,G.y*=i.y/2,K.x*=i.x/2,K.y*=i.y/2,J.start.copy(G),J.start.z=0,J.end.copy(K),J.end.z=0;let s=J.closestPointToPointParameter(ge,!0);J.at(s,ve);let u=T.lerp(G.z,K.z,s),f=u>=-1&&u<=1,p=ge.distanceTo(ve)<xe*.5;if(f&&p){J.start.fromBufferAttribute(c,t),J.end.fromBufferAttribute(l,t),J.start.applyMatrix4(o),J.end.applyMatrix4(o);let r=new a,i=new a;X.distanceSqToSegment(J.start,J.end,i,r),n.push({point:i,pointOnLine:r,distance:X.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[fe]:null})}}}var Te=class extends te{constructor(e=new H,t=new pe({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)W.fromBufferAttribute(t,e),he.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+W.distanceTo(he);let i=new h(r,2,1);return e.setAttribute(`instanceDistanceStart`,new E(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new E(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;X=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;xe=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),be.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?xe*.5:Se(r,Math.max(r.near,be.distanceToPoint(X.origin)),s.resolution),be.radius+=c,X.intersectsSphere(be)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ye.copy(o.boundingBox).applyMatrix4(a);let l;l=n?xe*.5:Se(r,Math.max(r.near,ye.distanceToPoint(X.origin)),s.resolution),ye.expandByScalar(l),X.intersectsBox(ye)!==!1&&(n?Ce(this,t):we(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(me),this.material.uniforms.resolution.value.set(me.z,me.w))}},Ee=class extends Te{constructor(e=new U,t=new pe({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type=`Line2`}},De=k.forwardRef(function({points:e,color:t=16777215,vertexColors:n,linewidth:r,lineWidth:i,segments:o,dashed:c,...l},u){var d;let f=ie(e=>e.size),p=k.useMemo(()=>o?new Te:new Ee,[o]),[m]=k.useState(()=>new pe),h=(n==null||(d=n[0])==null?void 0:d.length)===4?4:3,g=k.useMemo(()=>{let r=o?new H:new U,i=e.map(e=>{let t=Array.isArray(e);return e instanceof a||e instanceof b?[e.x,e.y,e.z]:e instanceof x?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=16777215;let e=n.map(e=>e instanceof s?e.toArray():e);r.setColors(e.flat(),h)}return r},[e,o,n,h]);return k.useLayoutEffect(()=>{p.computeLineDistances()},[e,p]),k.useLayoutEffect(()=>{c?m.defines.USE_DASH=``:delete m.defines.USE_DASH,m.needsUpdate=!0},[c,m]),k.useEffect(()=>()=>{g.dispose(),m.dispose()},[g]),k.createElement(`primitive`,re({object:p,ref:u},l),k.createElement(`primitive`,{object:g,attach:`geometry`}),k.createElement(`primitive`,re({object:m,attach:`material`,color:t,vertexColors:!!n,resolution:[f.width,f.height],linewidth:r??i??1,dashed:c,transparent:h===4},l)))}),Z=r(),Oe=1.65,ke=2.4,Ae=`#b6a893`,je=`#4b4f56`,Me=`#e9ecf2`,Ne=`#eef0f4`,Pe=.15,Fe=50,Q={x:`#e5484d`,y:`#30a46c`,z:`#3b82f6`},Ie=!1,Le=!0,Re={KeyW:`ileri`,ArrowUp:`ileri`,KeyS:`geri`,ArrowDown:`geri`,KeyA:`sol`,ArrowLeft:`sol`,KeyD:`sag`,ArrowRight:`sag`},ze=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),$=(e,t=2)=>Number.isFinite(e)?String(Number(e.toFixed(t))).replace(`.`,`,`):`—`,Be=e=>Number(String(e).replace(`,`,`.`)),Ve=(e,t,n)=>Math.min(n,Math.max(t,e));function He(e,t,n,r){let i=t?.w||0,a=t?.h||0;return{x:(t?.kose===`sol`?0:t?.kose===`sag`?n-i:t?.kose===`iki`?(n-i)/2:null)??(n>i?Ve(e.x,0,n-i):(n-i)/2),y:r>a?Ve(e.y,0,r-a):0,z:Ve(e.z||0,0,10)}}function Ue(e,t,n,r=0){let i=e?.w||0,a=e?.h||0;return He({x:(t-i)/2,y:Math.max(.3,1.7-a/2),z:r},e,t,n)}var We=.12;function Ge(e,t,n,r){let i=t?.w||0,a=t?.h||0,o=(e,t)=>{for(let n of t)if(Math.abs(e-n)<We)return n;return Math.round(e*100)/100};return{...e,x:o(e.x,[0,n-i,(n-i)/2]),y:o(e.y,[0,r-a,(r-a)/2])}}function Ke(e,t,n){let r=t?.w||0,i=t?.h||0;return[e.x+r/2-n/2,e.y+i/2,e.z]}var qe=new Map;function Je(e,t){let n=`${e}x${t}`;return qe.has(n)||qe.set(n,new o(e,t)),qe.get(n)}function Ye({en:e,boy:t,zeminDerin:n,sol:r,sag:i,tavan:a,onTikla:o,suruklendiRef:s}){let c=[{ad:`sol`,x:-e/2,r:Math.PI/2,ayar:r},{ad:`sag`,x:e/2,r:-Math.PI/2,ayar:i}].map(e=>({...e,ayar:{acik:!!e.ayar?.acik,derin:n}})).filter(e=>e.ayar?.acik&&e.ayar.derin>0),l=n,u=Math.max(1,Math.min(5,Math.round(l/2))),d=e;return(0,Z.jsxs)(`group`,{children:[(0,Z.jsxs)(`mesh`,{position:[0,0,n/2],rotation:[-Math.PI/2,0,0],receiveShadow:!0,children:[(0,Z.jsx)(`planeGeometry`,{args:[d,n]}),(0,Z.jsx)(`meshStandardMaterial`,{color:Ae,roughness:.92})]}),(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`mesh`,{position:[0,t,l/2],rotation:[Math.PI/2,0,0],children:[(0,Z.jsx)(`planeGeometry`,{args:[e,l]}),(0,Z.jsx)(`meshStandardMaterial`,{color:Ne,roughness:.95})]}),Array.from({length:u},(n,r)=>(0,Z.jsxs)(`mesh`,{position:[0,t-.01,l*(r+.5)/u],rotation:[Math.PI/2,0,0],children:[(0,Z.jsx)(`planeGeometry`,{args:[e*.5,.14]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#ffffff`,emissive:`#fff6e6`,emissiveIntensity:1.3,toneMapped:!1})]},r))]}),c.map(e=>(0,Z.jsxs)(`group`,{children:[(0,Z.jsxs)(`mesh`,{position:[e.x+(e.ad===`sol`?-.15/2:Pe/2),t/2,e.ayar.derin/2],castShadow:!0,receiveShadow:!0,children:[(0,Z.jsx)(`boxGeometry`,{args:[Pe,t,e.ayar.derin]}),(0,Z.jsx)(`meshStandardMaterial`,{color:Me,roughness:.95})]}),(0,Z.jsxs)(`mesh`,{position:[e.x+(e.ad===`sol`?.006:-.006),.05,e.ayar.derin/2],rotation:[0,e.r,0],children:[(0,Z.jsx)(`planeGeometry`,{args:[e.ayar.derin,.1]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#35383e`,roughness:.6,metalness:.08})]})]},e.ad)),(0,Z.jsxs)(`mesh`,{position:[0,t/2,-.15/2],castShadow:!0,receiveShadow:!0,onClick:e=>{e.stopPropagation(),!s.current&&(e.point.z<-.01||o(e.point.x,e.point.y))},children:[(0,Z.jsx)(`boxGeometry`,{args:[e,t,Pe]}),(0,Z.jsx)(`meshStandardMaterial`,{color:je,roughness:.95})]}),(0,Z.jsxs)(`lineSegments`,{position:[0,t/2,.002],children:[(0,Z.jsx)(`edgesGeometry`,{args:[Je(e,t)]}),(0,Z.jsx)(`lineBasicMaterial`,{color:`#7b818a`})]}),(0,Z.jsxs)(`mesh`,{position:[0,.05,.006],children:[(0,Z.jsx)(`planeGeometry`,{args:[e,.1]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#35383e`,roughness:.6,metalness:.08})]})]})}function Xe({urun:e,konum:t,onOlcu:n,onTut:r,imlecRef:i,koseTipi:a,koseTaraf:o}){let s=(0,k.useRef)(null),l=(0,k.useRef)(null),u=(0,k.useRef)(null),d=(0,k.useRef)(!0),f=(0,k.useMemo)(()=>new g,[]),p=(0,k.useMemo)(()=>new g,[]),m=JSON.stringify([e?.model?.id,e?.model?.widthMm,e?.model?.heightMm,e?.model?.depthMm,e?.cols,e?.rows,e?.screenType,e?.curveAmount,e?.lYon,e?.grupTipi,(e?.screens||[]).map(e=>[e.id,e.cols,e.rows,e.type,e.yon,e.wm,e.hm]),a,o]);(0,k.useEffect)(()=>{d.current=!0},[m]);let h=(e,t)=>{if(!a)return 0;let n=.2,r=null;for(let i=-90;i<=90;i+=5){let s=i*Math.PI/180;if(t.rotation.y=s,e.updateWorldMatrix(!0,!0),f.setFromObject(e),f.isEmpty())continue;let c=0;e.traverse(e=>{if(!e.isMesh||c||(p.setFromObject(e),p.isEmpty()))return;let t=p.max.z<=f.min.z+n,r=p.max.x<=f.min.x+n,i=p.min.x>=f.max.x-n;!t&&!(a===`u`?r||i:o===`sag`?i:r)&&c++});let l=f.max.z-f.min.z;!c&&l>n*1.5&&(!r||Math.abs(s)<Math.abs(r))&&(r=s)}return t.rotation.y=r??0,r};return w(()=>{if(!d.current||!s.current||!l.current||!u.current)return;let e=s.current;if(e.position.set(0,0,0),u.current.rotation.y=0,e.updateWorldMatrix(!0,!0),f.setFromObject(e),f.isEmpty())return;let t=h(e,u.current);e.updateWorldMatrix(!0,!0),f.setFromObject(e);let r=l.current.position,i={w:f.max.x-f.min.x,h:f.max.y-f.min.y,d:f.max.z-f.min.z,cx:(f.min.x+f.max.x)/2-r.x,cy:(f.min.y+f.max.y)/2-r.y,arka:f.min.z-r.z,kose:t==null||!a?null:a===`u`?`iki`:o===`sag`?`sag`:`sol`};e.position.set(-i.cx,-i.cy,-i.arka+.004),d.current=!1,n(i)}),(0,Z.jsx)(`group`,{ref:l,position:t,onPointerDown:r,onPointerOver:e=>{e.stopPropagation(),i.current&&(i.current.style.cursor=`grab`)},onPointerOut:()=>{i.current&&(i.current.style.cursor=``)},children:(0,Z.jsx)(`group`,{ref:s,children:(0,Z.jsx)(`group`,{ref:u,children:(0,Z.jsx)(c,{...e})})})})}function Ze({duvarEn:e,duvarBoy:t}){let n=Math.min(1.2,Math.max(.45,Math.min(e,t)*.3)),r=[-e/2+.02,.02,.02],i=[{ad:`X`,renk:Q.x,uc:[r[0]+n,r[1],r[2]],don:[0,0,-Math.PI/2]},{ad:`Y`,renk:Q.y,uc:[r[0],r[1]+n,r[2]],don:[0,0,0]},{ad:`Z`,renk:Q.z,uc:[r[0],r[1],r[2]+n],don:[Math.PI/2,0,0]}],a=(e,t,n)=>(0,Z.jsx)(`div`,{style:{background:e,color:`#fff`,font:`700 ${n?11:12}px system-ui`,padding:`1px 7px`,borderRadius:999,whiteSpace:`nowrap`,pointerEvents:`none`},children:t});return(0,Z.jsxs)(`group`,{children:[i.map(e=>(0,Z.jsxs)(`group`,{children:[(0,Z.jsx)(De,{points:[r,e.uc],color:e.renk,lineWidth:3}),(0,Z.jsxs)(`mesh`,{position:e.uc,rotation:e.don,children:[(0,Z.jsx)(`coneGeometry`,{args:[n*.06,n*.16,16]}),(0,Z.jsx)(`meshBasicMaterial`,{color:e.renk})]}),(0,Z.jsx)(z,{position:[e.uc[0]+(e.ad===`X`?n*.12:0),e.uc[1]+(e.ad===`Y`?n*.14:.04),e.uc[2]+(e.ad===`Z`?n*.12:0)],center:!0,zIndexRange:[10,0],children:a(e.renk,e.ad)})]},e.ad)),(0,Z.jsxs)(`mesh`,{position:r,children:[(0,Z.jsx)(`sphereGeometry`,{args:[n*.05,16,12]}),(0,Z.jsx)(`meshBasicMaterial`,{color:`#ffffff`})]}),(0,Z.jsx)(z,{position:[r[0]+.05,r[1]-.12,r[2]+.05],center:!0,zIndexRange:[10,0],children:a(`#171c24`,`0, 0, 0`,!0)})]})}function Qe({konum:e,kap:t,duvarEn:n}){if(!t)return null;let r=-n/2,i=e.x+r,a=.012,o=e.y+t.h/2,s=(e,t)=>(0,Z.jsx)(`div`,{style:{background:e,color:`#fff`,font:`700 12px system-ui`,padding:`2px 7px`,borderRadius:999,whiteSpace:`nowrap`,pointerEvents:`none`},children:t});return(0,Z.jsxs)(`group`,{children:[e.x>.01&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(De,{points:[[r,o,a],[i,o,a]],color:Q.x,lineWidth:2,dashed:!0,dashSize:.08,gapSize:.05}),(0,Z.jsx)(z,{position:[(r+i)/2,o+.12,a],center:!0,zIndexRange:[10,0],children:s(Q.x,`X ${$(e.x)} m`)})]}),e.y>.01&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(De,{points:[[i+t.w/2,.02,a],[i+t.w/2,e.y,a]],color:Q.y,lineWidth:2,dashed:!0,dashSize:.08,gapSize:.05}),(0,Z.jsx)(z,{position:[i+t.w/2+.05,e.y/2,a],zIndexRange:[10,0],children:s(Q.y,`Y ${$(e.y)} m`)})]})]})}function $e({duvarEn:e,derin:t,sol:n,sag:r,tuslarRef:i,bakisRef:a,konumRef:o,baslangicX:s=0,baslangicZ:c,hedef:l,onMesafe:u}){let{camera:d}=ie(),f=(0,k.useRef)(0);return(0,k.useEffect)(()=>{o.current={x:s,z:c};let e=Math.atan2(l.y-Oe,c-l.z);a.current={yaw:0,pitch:Math.max(-.6,Math.min(.6,e))}},[o,a,s,c]),w((s,c)=>{let p=Math.min(c,.06)*ke,m=i.current,h=!!m.ileri-+!!m.geri,g=!!m.sag-+!!m.sol,{yaw:_,pitch:v}=a.current,y=o.current;if(h||g){let i=Math.hypot(h,g)||1;y.x+=(-Math.sin(_)*h+Math.cos(_)*g)/i*p,y.z+=(-Math.cos(_)*h-Math.sin(_)*g)/i*p;let a=n?.acik&&y.z<n.derin+.3?-e/2+.4:-e/2-3.5,o=r?.acik&&y.z<r.derin+.3?e/2-.4:e/2+3.5;y.x=Math.min(o,Math.max(a,y.x)),y.z=Math.min(t-.3,Math.max(.5,y.z))}d.position.set(y.x,Oe,y.z),d.rotation.set(v,_,0,`YXZ`),s.clock.elapsedTime-f.current>.2&&(f.current=s.clock.elapsedTime,u(ze(d.position,l)))}),null}function et({konum:e}){return(0,Z.jsxs)(`group`,{position:e,children:[(0,Z.jsxs)(`mesh`,{position:[0,1.62,0],castShadow:!0,children:[(0,Z.jsx)(`sphereGeometry`,{args:[.11,16,12]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#39404b`,roughness:.8})]}),(0,Z.jsxs)(`mesh`,{position:[0,.98,0],castShadow:!0,children:[(0,Z.jsx)(`capsuleGeometry`,{args:[.16,.72,4,12]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#39404b`,roughness:.8})]}),(0,Z.jsxs)(`mesh`,{position:[0,.3,0],castShadow:!0,children:[(0,Z.jsx)(`capsuleGeometry`,{args:[.11,.42,4,10]}),(0,Z.jsx)(`meshStandardMaterial`,{color:`#2b313a`,roughness:.8})]})]})}function tt(e,t,n){let r=Fe*Math.PI/360,i=Math.tan(r),a=i*Math.max(.3,n);return Math.max(t/2/i,e/2/a)*1.12+Pe}function nt({duvarEn:e,duvarBoy:t,urun:n,konum:r,kap:i,kip:o,bakis:s,izlemeM:c,insanGoster:l,olcuGoster:u,tuslarRef:d,bakisRef:f,konumRef:p,onTikla:m,onOlcu:h,onMesafe:g,onKonum:_,suruklendiRef:v,ekranTutulduRef:y,kadrajSayac:ee,koseTipi:te,koseTaraf:ne,sol:re,sag:b,tavan:w}){let{camera:T,size:E,gl:D}=ie(),A=(0,k.useMemo)(()=>Ke(r,i,e),[r,i,e]),j=(0,k.useMemo)(()=>({x:A[0],y:A[1],z:A[2]}),[A]),M=i?.w||1,N=i?.h||1,P=E.width/Math.max(1,E.height),oe=tt(e,t,P),F=Math.max(6,c+2.5,(i?.d||0)+2,re?.acik?re.derin+1:0,b?.acik?b.derin+1:0),I=(0,k.useRef)(null);(0,k.useEffect)(()=>{if(o!==`don`)return;let n,r;if(s===`mesafe`){n=A[0],r=A[1];let e=Math.max(.6,c);T.position.set(A[0],Oe,A[2]+e);let t=Math.max(.3,e-(i?.d||0)),a=.6,o=Math.atan(N/2/(a*t)),s=Math.atan(Math.tan(Math.atan(M/2/(a*t)))/Math.max(.3,P)),l=2*Math.max(o,s)*180/Math.PI;T.fov=Math.min(100,Math.max(Fe,l))}else{n=A[0],r=A[1];let i=Math.max(Math.abs(-e/2-n),Math.abs(e/2-n)),a=Math.max(Math.abs(r),Math.abs(t-r)),o=tt(i*2,a*2,P);T.fov=Fe,T.position.set(n+o*.12,r,o)}T.updateProjectionMatrix(),T.lookAt(n,r,0),I.current&&(I.current.target.set(n,r,0),I.current.update()),g(ze(T.position,j))},[o,s,c,e,t,P,ee]);let se=(0,k.useRef)(A);se.current=A;let ce=(0,k.useCallback)(()=>{let e=I.current,t=se.current;!e||!t||(e.target.set(t[0],t[1],t[2]),e.update())},[]);(0,k.useEffect)(()=>{y.current||ce()},[A,ce,y]);let L=(0,k.useMemo)(()=>new O,[]),R=(0,k.useMemo)(()=>new S(new a(0,0,1),0),[]),le=(0,k.useMemo)(()=>new x,[]),ue=(0,k.useMemo)(()=>new a,[]),de=e=>{let t=D.domElement.getBoundingClientRect();return le.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),L.setFromCamera(le,T),L.ray.intersectPlane(R,ue)?ue:null},z=n=>{if(!i)return;n.stopPropagation(),R.constant=-r.z;let a=de(n.nativeEvent);if(!a)return;let o={dx:a.x-A[0],dy:a.y-A[1],kap:i,en:e,boy:t,z:r.z};y.current=!0,I.current&&(I.current.enabled=!1),D.domElement.style.cursor=`grabbing`;let s=e=>{let t=de(e);if(!t)return;let n=t.x-o.dx,r=t.y-o.dy;_(He(Ge({x:n-o.kap.w/2+o.en/2,y:r-o.kap.h/2,z:o.z},o.kap,o.en,o.boy),o.kap,o.en,o.boy))},c=()=>{window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),I.current&&(I.current.enabled=!0),D.domElement.style.cursor=``,ce(),v.current=!0,setTimeout(()=>{y.current=!1,v.current=!1},0)};window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c)},fe=(0,k.useMemo)(()=>({current:D.domElement}),[D]);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`color`,{attach:`background`,args:[`#0d1117`]}),(0,Z.jsx)(`fog`,{attach:`fog`,args:[`#0d1117`,oe+15,oe+60]}),(0,Z.jsx)(k.Suspense,{fallback:null,children:(0,Z.jsx)(ae,{preset:`warehouse`})}),(0,Z.jsx)(`ambientLight`,{intensity:.55}),(0,Z.jsx)(`directionalLight`,{position:[3,t+3,6],intensity:.95,castShadow:!0}),(0,Z.jsx)(Ye,{en:e,boy:t,zeminDerin:F,sol:re,sag:b,tavan:w,onTikla:m,suruklendiRef:v}),(0,Z.jsx)(Xe,{urun:n,konum:A,onOlcu:h,onTut:z,imlecRef:fe,koseTipi:te,koseTaraf:ne}),u&&o===`don`&&(0,Z.jsx)(Qe,{konum:r,kap:i,duvarEn:e}),(0,Z.jsx)(Ze,{duvarEn:e,duvarBoy:t}),l&&o===`don`&&(0,Z.jsx)(et,{konum:[A[0]-M/2-.7<-e/2+.3?A[0]+M/2+.7:A[0]-M/2-.7,0,r.z+.45]}),o===`don`?(0,Z.jsx)(C,{ref:I,onChange:()=>g(ze(T.position,j)),enableDamping:!1,enablePan:!1,minDistance:1.2,maxDistance:Math.max(14,oe*1.8,M*4,N*4),maxPolarAngle:Math.PI/2-.03,minAzimuthAngle:-1.22,maxAzimuthAngle:1.22}):(0,Z.jsx)($e,{duvarEn:e,derin:F,sol:re,sag:b,tuslarRef:d,bakisRef:f,konumRef:p,baslangicX:A[0],baslangicZ:Math.min(F-.3,A[2]+Math.max(.6,c)),hedef:j,onMesafe:g})]})}function rt({duvarEn:e,duvarBoy:t,kap:n,konum:r}){let i=Math.max(70,Math.min(140,236*t/Math.max(.1,e))),a=Math.min(236/e,i/t),o=e*a,s=t*a,c=(236-o)/2,l=(n?.w||0)*a,u=(n?.h||0)*a,d=c+r.x*a,f=6+s-r.y*a-u;return(0,Z.jsxs)(`svg`,{viewBox:`0 0 236 ${s+22}`,className:`mb-2 w-full`,"aria-hidden":`true`,children:[(0,Z.jsx)(`rect`,{x:c,y:6,width:o,height:s,fill:`#4b4f56`,stroke:`#7b818a`}),(0,Z.jsx)(`line`,{x1:c-6,y1:6+s,x2:c+o+6,y2:6+s,stroke:`#9aa3af`,strokeWidth:`2`}),n&&(0,Z.jsx)(`rect`,{x:d,y:f,width:Math.max(2,l),height:Math.max(2,u),fill:`#0b0f14`,stroke:`#e2e8f0`,strokeWidth:`0.75`}),n&&r.x>.01&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`line`,{x1:c,y1:f+u/2,x2:d,y2:f+u/2,stroke:Q.x,strokeWidth:`1.5`,strokeDasharray:`3 2`}),(0,Z.jsx)(`text`,{x:(c+d)/2,y:f+u/2-4,textAnchor:`middle`,fontSize:`10`,fontWeight:`700`,fill:Q.x,children:`X`})]}),n&&r.y>.01&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`line`,{x1:d+l/2,y1:6+s,x2:d+l/2,y2:f+u,stroke:Q.y,strokeWidth:`1.5`,strokeDasharray:`3 2`}),(0,Z.jsx)(`text`,{x:d+l/2+4,y:(6+s+f+u)/2+3,fontSize:`10`,fontWeight:`700`,fill:Q.y,children:`Y`})]}),(0,Z.jsxs)(`text`,{x:c,y:6+s+16,fontSize:`9.5`,fill:`#8b949e`,children:[$(e),` m`]}),(0,Z.jsxs)(`text`,{x:c+o,y:6+s+16,textAnchor:`end`,fontSize:`9.5`,fill:Q.z,fontWeight:`700`,children:[`Z `,$(r.z),` m`]})]})}function it({t:e,enM:t,boyM:n,urun:r,duvarEn:i,duvarBoy:a,duvarEnAz:o=.5,duvarBoyAz:s=.5,izlemeMesafesi:c,kose:l=null,onDuvar:u,onKapat:d}){let f=l===`l`||l===`u`?l:null,[p,m]=(0,k.useState)(`sol`),[h,g]=(0,k.useState)({acik:Le,derin:2}),[_,y]=(0,k.useState)({acik:Le,derin:2}),[ee,te]=(0,k.useState)(!1),[ne,re]=(0,k.useState)({sol:`2`,sag:`2`}),b=(0,k.useRef)({sol:!1,sag:!1}),x=Number(c)>0?Number(c):4,S=Math.max(.5,Number(i)||0),C=Math.max(.5,Number(a)||0),[w,T]=(0,k.useState)(null),[E,D]=(0,k.useState)({x:Math.max(0,(S-t)/2),y:Math.max(.3,1.7-n/2),z:0}),[O,ie]=(0,k.useState)(`don`),[ae,A]=(0,k.useState)(0),[j,M]=(0,k.useState)(Ie),[N,P]=(0,k.useState)(!0),[oe,F]=(0,k.useState)(0),[I,se]=(0,k.useState)(`mesafe`),[ce,L]=(0,k.useState)($(S)),[R,le]=(0,k.useState)($(C)),[ue,de]=(0,k.useState)({x:``,y:``,z:``}),z=(0,k.useRef)({ileri:!1,geri:!1,sol:!1,sag:!1}),fe=(0,k.useRef)({yaw:0,pitch:0}),B=(0,k.useRef)({x:0,z:5}),V=(0,k.useRef)(!1),H=(0,k.useRef)(null),U=(0,k.useRef)(!1),pe=(0,k.useRef)(!1);(0,k.useEffect)(()=>{L($(S))},[S]),(0,k.useEffect)(()=>{le($(C))},[C]),(0,k.useEffect)(()=>{de({x:$(E.x),y:$(E.y),z:$(E.z)})},[E]),(0,k.useEffect)(()=>{w&&(U.current?D(e=>He(e,w,S,C)):(D(e=>Ue(w,S,C,e.z)),F(e=>e+1)))},[w,S,C]),(0,k.useEffect)(()=>{let e=e=>{if(e.key===`Escape`){d?.();return}if(e.target?.tagName===`INPUT`)return;let t=Re[e.code];t&&(z.current[t]=!0,O===`yuru`&&e.preventDefault())},t=e=>{let t=Re[e.code];t&&(z.current[t]=!1)};return window.addEventListener(`keydown`,e),window.addEventListener(`keyup`,t),()=>{window.removeEventListener(`keydown`,e),window.removeEventListener(`keyup`,t)}},[O,d]),(0,k.useEffect)(()=>{z.current={ileri:!1,geri:!1,sol:!1,sag:!1}},[O]);let me=(0,k.useCallback)((e,t)=>{w&&(U.current=!0,D(n=>He({x:e+S/2-w.w/2,y:t-w.h/2,z:n.z},w,S,C)))},[w,S,C]),W=()=>{let e=Be(ce),t=Be(R),n=Number.isFinite(e)&&e>0?Math.min(40,Math.max(o,e)):S,r=Number.isFinite(t)&&t>0?Math.min(40,Math.max(s,t)):C;L($(n)),le($(r)),(n!==S||r!==C)&&u?.(n,r)},he=()=>{let e=(e,t)=>{let n=Be(e);return Number.isFinite(n)?n:t},t=He({x:e(ue.x,E.x),y:e(ue.y,E.y),z:e(ue.z,E.z)},w,S,C);U.current=!0,D(t),F(e=>e+1),de({x:$(t.x),y:$(t.y),z:$(t.z)})},G=e=>{H.current={x:e.clientX,y:e.clientY},V.current=!1},K=e=>{let t=H.current;if(!t||(!V.current&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>6&&(V.current=!0),O!==`yuru`||!V.current||pe.current))return;let n=fe.current;n.yaw-=(e.clientX-t.x)*.0045,n.pitch=Math.min(1.2,Math.max(-1.2,n.pitch-(e.clientY-t.y)*.0045)),H.current={x:e.clientX,y:e.clientY}},q=w?.kose||null,ge=w?.d||0;(0,k.useEffect)(()=>{},[q,ge]);let _e=e=>{b.current[e]=!1,(e===`sol`?g:y)(e=>({...e,acik:!e.acik}))},J=()=>{H.current=null,setTimeout(()=>{V.current=!1},0)},ve=(e,t)=>n=>{n.preventDefault(),z.current[e]=t},ye=w&&(w.w>S+.005||w.h>C+.005),be=`w-20 rounded border border-white/20 bg-transparent px-2 py-1.5 text-right text-[14px] tabular-nums`;return(0,Z.jsxs)(`div`,{className:`fixed inset-0 z-[120] flex flex-col bg-[#0d1117] text-neutral-100`,children:[(0,Z.jsxs)(`div`,{className:`flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-white/10 px-3 py-2.5 sm:px-4`,children:[(0,Z.jsx)(`button`,{type:`button`,onClick:d,"aria-label":e(`sanal.kapat`),className:`rounded-lg px-2 py-1 text-[22px] leading-none text-neutral-400 hover:bg-white/10`,children:`×`}),(0,Z.jsx)(`b`,{className:`text-[16px] font-semibold`,children:e(`mekan.sanal`)}),(0,Z.jsx)(`div`,{className:`ml-auto items-center gap-1 rounded-full bg-white/10 p-1 hidden`,children:[{k:`don`,e:e(`sanal.don`)},{k:`yuru`,e:e(`sanal.yuru`)}].map(e=>(0,Z.jsx)(`button`,{type:`button`,onClick:()=>ie(e.k),className:`rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${O===e.k?`bg-sky-600 text-white`:`text-neutral-300 hover:text-white`}`,children:e.e},e.k))}),(0,Z.jsxs)(`span`,{className:`rounded-full bg-white/10 px-3 py-1.5 text-[13px] tabular-nums`,children:[e(`sanal.mesafe`),`: `,(0,Z.jsxs)(`b`,{children:[ae>0?$(ae):`—`,` m`]})]})]}),(0,Z.jsxs)(`div`,{className:`flex min-h-0 flex-1 flex-col lg:flex-row`,children:[(0,Z.jsxs)(`div`,{className:`relative min-h-0 flex-1 touch-none`,onPointerDown:G,onPointerMove:K,onPointerUp:J,onPointerLeave:J,children:[(0,Z.jsx)(v,{shadows:!0,dpr:[1,1.8],camera:{fov:Fe,near:.05,far:300,position:[0,Oe,6]},style:{cursor:O===`yuru`?`grab`:`default`},children:(0,Z.jsx)(nt,{duvarEn:S,duvarBoy:C,urun:r,konum:E,kap:w,kip:O,bakis:I,izlemeM:x,insanGoster:j,olcuGoster:N,tuslarRef:z,bakisRef:fe,konumRef:B,onTikla:me,onOlcu:T,koseTipi:f,koseTaraf:p,sol:h,sag:_,tavan:ee,onMesafe:A,onKonum:e=>{U.current=!0,D(e)},suruklendiRef:V,ekranTutulduRef:pe,kadrajSayac:oe})}),(0,Z.jsx)(`div`,{className:`pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-black/55 px-3.5 py-1.5 text-[12.5px] text-neutral-200`,children:e(O===`yuru`?`sanal.ipucuYuru`:`sanal.ipucuDon`)}),(0,Z.jsxs)(`div`,{className:`absolute left-3 top-3 flex flex-col gap-1.5`,children:[Ie,O===`don`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`button`,{type:`button`,onClick:()=>P(e=>!e),"aria-pressed":N,className:`rounded-full px-3 py-1.5 text-[12.5px] font-semibold shadow transition-colors ${N?`bg-sky-600 text-white hover:bg-sky-500`:`bg-black/60 text-neutral-200 hover:bg-black/75`}`,children:e(N?`sanal.olcuGizle`:`sanal.olcuGoster`)}),[{k:`mesafe`,e:e(`sanal.mesafedenBak`)},{k:`duvar`,e:e(`sanal.tumDuvar`)}].map(e=>(0,Z.jsx)(`button`,{type:`button`,onClick:()=>{se(e.k),F(e=>e+1)},"aria-pressed":I===e.k,className:`rounded-full px-3 py-1.5 text-[12.5px] font-semibold shadow transition-colors ${I===e.k?`bg-sky-600 text-white hover:bg-sky-500`:`bg-black/60 text-neutral-200 hover:bg-black/75`}`,children:e.e},e.k))]})]}),O===`yuru`&&(0,Z.jsx)(`div`,{className:`absolute bottom-4 left-1/2 -translate-x-1/2 select-none`,children:(0,Z.jsxs)(`div`,{className:`grid grid-cols-3 gap-1.5`,children:[(0,Z.jsx)(`span`,{}),(0,Z.jsx)(ot,{yon:`ileri`,tut:ve,children:`▲`}),(0,Z.jsx)(`span`,{}),(0,Z.jsx)(ot,{yon:`sol`,tut:ve,children:`◀`}),(0,Z.jsx)(ot,{yon:`geri`,tut:ve,children:`▼`}),(0,Z.jsx)(ot,{yon:`sag`,tut:ve,children:`▶`})]})})]}),(0,Z.jsxs)(`aside`,{className:`shrink-0 overflow-y-auto border-t border-white/10 p-4 lg:w-80 lg:border-l lg:border-t-0`,children:[(0,Z.jsx)(`h3`,{className:`m-0 mb-2 text-[14px] font-semibold`,children:e(`sanal.duvar`)}),(0,Z.jsx)(`div`,{className:`mb-1 rounded-lg border border-white/10 p-3`,children:[{etiket:e(`sanal.duvarEn`),deger:ce,ata:L},{etiket:e(`sanal.duvarBoy`),deger:R,ata:le}].map(e=>(0,Z.jsxs)(`label`,{className:`mb-2 flex items-center gap-2 last:mb-0`,children:[(0,Z.jsx)(`span`,{className:`flex-1 text-[13px] text-neutral-300`,children:e.etiket}),(0,Z.jsx)(`input`,{value:e.deger,onChange:t=>e.ata(t.target.value),onBlur:W,onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},inputMode:`decimal`,className:be}),(0,Z.jsx)(`span`,{className:`text-[12px] text-neutral-500`,children:`m`})]},e.etiket))}),(0,Z.jsx)(`p`,{className:`m-0 mb-3 text-[11.5px] text-neutral-500`,children:e(`sanal.duvarNot`)}),(0,Z.jsx)(`div`,{className:`mb-4 rounded-lg border border-white/10 p-3`,children:[{ad:`sol`,etiket:e(`sanal.solYan`),d:h},{ad:`sag`,etiket:e(`sanal.sagYan`),d:_}].map(t=>(0,Z.jsxs)(`div`,{className:`mb-2 flex items-center gap-2 last:mb-0`,children:[(0,Z.jsx)(`span`,{className:`flex-1 text-[13px] text-neutral-300`,children:t.etiket}),(0,Z.jsx)(at,{acik:t.d.acik,onClick:()=>_e(t.ad),t:e})]},t.ad))}),Ie,(0,Z.jsx)(`h3`,{className:`m-0 mb-1 text-[14px] font-semibold`,children:e(`sanal.konum`)}),(0,Z.jsx)(`p`,{className:`m-0 mb-2 text-[12px] text-neutral-400`,children:e(`sanal.konumNot`)}),(0,Z.jsxs)(`div`,{className:`mb-2 rounded-lg border border-white/10 p-3`,children:[(0,Z.jsx)(rt,{duvarEn:S,duvarBoy:C,kap:w,konum:E}),[{ad:`x`,etiket:e(`sanal.konumX`)},{ad:`y`,etiket:e(`sanal.konumY`)},{ad:`z`,etiket:e(`sanal.konumZ`)}].map(e=>(0,Z.jsxs)(`label`,{className:`mb-2 flex items-center gap-2 last:mb-0`,children:[(0,Z.jsx)(`span`,{className:`grid h-5 w-5 shrink-0 place-items-center rounded text-[11px] font-bold text-white`,style:{background:Q[e.ad]},children:e.ad.toUpperCase()}),(0,Z.jsx)(`span`,{className:`flex-1 text-[12.5px] leading-tight text-neutral-300`,children:e.etiket}),(0,Z.jsx)(`input`,{value:ue[e.ad],onChange:t=>de(n=>({...n,[e.ad]:t.target.value})),onBlur:he,onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},inputMode:`decimal`,disabled:!w||e.ad===`x`&&!!w?.kose,className:`${be} disabled:opacity-50`}),(0,Z.jsx)(`span`,{className:`text-[12px] text-neutral-500`,children:`m`})]},e.ad))]}),f===`l`&&(0,Z.jsxs)(`div`,{className:`mb-3`,children:[(0,Z.jsx)(`div`,{className:`mb-1.5 text-[12.5px] text-neutral-400`,children:e(`sanal.koseHangi`)}),(0,Z.jsx)(`div`,{className:`flex gap-1.5`,children:[{k:`sol`,e:e(`sanal.koseSol`)},{k:`sag`,e:e(`sanal.koseSag`)}].map(e=>(0,Z.jsx)(`button`,{type:`button`,onClick:()=>{m(e.k),F(e=>e+1)},className:`flex-1 rounded-md border px-2 py-1.5 text-[12.5px] font-semibold ${p===e.k?`border-sky-500 bg-sky-500/15 text-sky-300`:`border-white/15 text-neutral-400`}`,children:e.e},e.k))})]}),f&&w&&!w.kose&&(0,Z.jsx)(`p`,{className:`m-0 mb-3 rounded-lg bg-white/5 px-3 py-2 text-[12px] text-neutral-400`,children:e(`sanal.koseYok`)}),w?.kose===`iki`&&Math.abs(w.w-S)>.02&&(0,Z.jsx)(`p`,{className:`m-0 mb-3 rounded-lg bg-white/5 px-3 py-2 text-[12px] text-neutral-400`,children:e(`sanal.uGenislik`).replace(`{m}`,$(w.w))}),(0,Z.jsx)(`button`,{type:`button`,onClick:()=>{U.current=!1,w&&(D(e=>Ue(w,S,C,e.z)),F(e=>e+1))},className:`mb-4 w-full rounded-full border border-white/20 px-4 py-2 text-[13px] font-semibold hover:border-white/50`,children:e(`sanal.ortala`)}),(0,Z.jsxs)(`div`,{className:`rounded-lg bg-white/5 p-3 text-[12.5px] leading-relaxed text-neutral-400`,children:[e(`sanal.tasarim`),`: `,(0,Z.jsxs)(`b`,{className:`text-neutral-200`,children:[$(t),` × `,$(n),` m`]}),(0,Z.jsx)(`br`,{}),e(`sanal.izlemeMesafesi`),`: `,(0,Z.jsxs)(`b`,{className:`text-neutral-200`,children:[$(x),` m`]}),w&&(Math.abs(w.w-t)>.02||Math.abs(w.h-n)>.02)&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`br`,{}),e(`sanal.duvardaKaplar`),`: `,(0,Z.jsxs)(`b`,{className:`text-neutral-200`,children:[$(w.w),` × `,$(w.h),` m`]})]})]}),ye&&(0,Z.jsx)(`p`,{className:`m-0 mt-3 rounded-lg bg-amber-500/15 px-3 py-2 text-[12px] text-amber-300`,children:e(`sanal.sigmiyor`)})]})]})]})}function at({acik:e,onClick:t,t:n}){return(0,Z.jsx)(`button`,{type:`button`,onClick:t,"aria-pressed":e,className:`min-w-[72px] rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${e?`bg-sky-600 text-white hover:bg-sky-500`:`border border-white/20 text-neutral-400 hover:border-white/50`}`,children:n(e?`sanal.acik`:`sanal.kapali`)})}function ot({yon:e,tut:t,children:n}){return(0,Z.jsx)(`button`,{type:`button`,onPointerDown:t(e,!0),onPointerUp:t(e,!1),onPointerLeave:t(e,!1),onPointerCancel:t(e,!1),className:`h-11 w-11 rounded-lg bg-white/15 text-[14px] text-white backdrop-blur hover:bg-white/25 active:bg-sky-600`,children:n})}export{it as default};