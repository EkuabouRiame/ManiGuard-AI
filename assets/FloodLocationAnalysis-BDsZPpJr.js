import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{C as r,c as i,d as a,f as o,i as s,l as c,m as l,o as u,p as d,u as f,w as p}from"./index-wUr64Dy-.js";var m=d();function h(e,t,n){t.bounds instanceof m.LatLngBounds&&t.bounds!==n.bounds&&e.setBounds(t.bounds),t.opacity!=null&&t.opacity!==n.opacity&&e.setOpacity(t.opacity),t.zIndex!=null&&t.zIndex!==n.zIndex&&e.setZIndex(t.zIndex)}var g=a(function({bounds:e,url:t,...n},r){let i=new m.ImageOverlay(t,e,n);return o(i,l(r,{overlayContainer:i}))},function(e,t,n){if(h(e,t,n),t.bounds!==n.bounds){let n=t.bounds instanceof m.LatLngBounds?t.bounds:new m.LatLngBounds(t.bounds);e.setBounds(n)}t.url!==n.url&&e.setUrl(t.url)}),_=e(t(),1),v=n(),y=[24.817,93.9368],b=[`Very low`,`Low`,`Moderate`,`High`,`Very high`],x=[`Strongest relative support`,`Moderate relative support`,`Limited geographic support`,`Environmental extrapolation`,`Extreme environmental novelty`],S=[`[0.0, 0.2)`,`[0.2, 0.4)`,`[0.4, 0.6)`,`[0.6, 0.8)`,`[0.8, 1.0]`];function C(e){return`/ManiGuard-AI/`+e.replace(/^\/+/,``)}function w({mapId:e,bounds:t,registerMap:n,synchronizeMaps:r,onSelect:i}){let a=c();return(0,_.useEffect)(()=>{a.fitBounds(t,{padding:[12,12],animate:!1});let r=n(e,a),i=new ResizeObserver(()=>{a.invalidateSize({pan:!1,debounceMoveend:!0})});return i.observe(a.getContainer()),()=>{i.disconnect(),r()}},[a,e,t,n]),f({moveend(){r(e,a)},click(e){i?.({latitude:e.latlng.lat,longitude:e.latlng.lng})}}),null}function T({layer:e,type:t}){let n=t===`susceptibility`,r=n?b:x;return(0,v.jsxs)(`div`,{className:`flood-legend`,"aria-label":`${e.title} legend`,style:{display:`grid`,gap:8,marginTop:16,fontSize:12},children:[r.map((t,r)=>(0,v.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:9},children:[(0,v.jsx)(`span`,{"aria-hidden":`true`,style:{width:18,height:18,flexShrink:0,borderRadius:3,border:`1px solid #64748b`,background:e.colors[r+1]}}),(0,v.jsx)(`span`,{children:t}),n&&(0,v.jsx)(`span`,{style:{marginLeft:`auto`,color:`#94a3b8`},children:S[r]})]},t)),(0,v.jsx)(`div`,{style:{color:`#94a3b8`,fontSize:11,marginTop:4},children:`Transparent areas: no research raster coverage.`})]})}function E({type:e,metadata:t,opacity:n,selectedLocation:r,registerMap:a,synchronizeMaps:o,onSelect:c,onLayerStatus:l}){let d=t.layers[e];return(0,v.jsxs)(`section`,{className:`panel flood-map-panel`,style:{minWidth:0},children:[(0,v.jsx)(`div`,{className:`panel-heading`,children:(0,v.jsx)(`h3`,{children:d.title})}),(0,v.jsxs)(u,{center:y,zoom:8,minZoom:5,maxZoom:16,scrollWheelZoom:!0,style:{height:440,width:`100%`,borderRadius:10,background:`#172b3b`},children:[(0,v.jsx)(s,{attribution:`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,url:`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,maxZoom:19}),(0,v.jsx)(g,{url:C(d.url),bounds:t.leaflet_bounds,opacity:n,interactive:!1,className:`flood-scientific-overlay`,eventHandlers:{load:()=>l(e,`loaded`),error:()=>l(e,`error`)}}),(0,v.jsx)(w,{mapId:e,bounds:t.leaflet_bounds,registerMap:a,synchronizeMaps:o,onSelect:c}),r&&(0,v.jsx)(i,{center:[r.latitude,r.longitude],radius:7,interactive:!1,pathOptions:{color:`#0f172a`,weight:3,fillColor:`#ffffff`,fillOpacity:1}})]}),(0,v.jsx)(T,{layer:d,type:e})]})}function D({selectedLocation:e=null,onSelect:t}){let[n,r]=(0,_.useState)(null),[i,a]=(0,_.useState)(``),[o,s]=(0,_.useState)(.75),[c,l]=(0,_.useState)(0),[u,d]=(0,_.useState)({susceptibility:`loading`,applicability:`loading`}),f=(0,_.useRef)({}),m=(0,_.useRef)(!1),h=(0,_.useRef)((e,t)=>(f.current[e]=t,()=>{f.current[e]===t&&delete f.current[e]})).current,g=(0,_.useRef)((e,t)=>{if(!m.current){m.current=!0;try{let n=t.getCenter(),r=t.getZoom();for(let[t,i]of Object.entries(f.current))t!==e&&(i.getZoom()===r&&i.getCenter().equals(n,1e-8)||i.setView(n,r,{animate:!1}))}finally{m.current=!1}}}).current;(0,_.useEffect)(()=>{let e=new AbortController;return p({signal:e.signal}).then(t=>{e.signal.aborted||(r(t),s(t.recommended_opacity))}).catch(t=>{e.signal.aborted||a(t.message||`Unable to load flood maps.`)}),()=>e.abort()},[c]);function y(){a(``),r(null),d({susceptibility:`loading`,applicability:`loading`}),l(e=>e+1)}function b(e,t){d(n=>({...n,[e]:t}))}function x(){let e=f.current.susceptibility||f.current.applicability;e&&n&&(e.fitBounds(n.leaflet_bounds,{padding:[12,12],animate:!1}),g(f.current.susceptibility?`susceptibility`:`applicability`,e))}let S={background:`#11283b`,color:`#e2f7ff`,border:`1px solid #2a465b`,padding:`10px 14px`,borderRadius:8,cursor:`pointer`};if(i)return(0,v.jsxs)(`section`,{className:`panel`,children:[(0,v.jsx)(`h3`,{children:`Flood research maps`}),(0,v.jsx)(`p`,{role:`alert`,className:`prediction-error`,children:i}),(0,v.jsx)(`button`,{type:`button`,onClick:y,style:S,children:`Retry loading maps`})]});if(!n)return(0,v.jsx)(`section`,{className:`panel`,role:`status`,children:`Loading corrected flood research maps...`});let C=Object.values(u).includes(`error`),w=Object.values(u).every(e=>e===`loaded`);return(0,v.jsxs)(`section`,{className:`flood-map-section`,"aria-label":`Flood research maps`,children:[(0,v.jsx)(`style`,{children:`
        .flood-scientific-overlay {
          image-rendering: pixelated;
        }

        .flood-map-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        @media (max-width: 1100px) {
          .flood-map-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}),(0,v.jsxs)(`div`,{className:`panel`,style:{marginBottom:18},children:[(0,v.jsxs)(`div`,{className:`panel-heading`,children:[(0,v.jsx)(`h3`,{children:`Flood susceptibility research`}),(0,v.jsx)(`span`,{children:`RF V2 | Web map 2.1`})]}),(0,v.jsx)(`p`,{className:`muted`,children:`Static environmental susceptibility mapping. Scientific raster resolution: 90 metres. Historical observations: 2002-2018.`}),(0,v.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,flexWrap:`wrap`,gap:16},children:[(0,v.jsxs)(`label`,{style:{display:`flex`,alignItems:`center`,gap:10,flexWrap:`wrap`},children:[`Overlay opacity`,(0,v.jsx)(`input`,{type:`range`,min:`0.3`,max:`1`,step:`0.05`,value:o,onChange:e=>s(Number(e.target.value)),style:{accentColor:`#29d8f0`}}),Math.round(o*100),`%`]}),(0,v.jsx)(`button`,{type:`button`,style:S,onClick:x,children:`Reset map view`})]}),(0,v.jsx)(`p`,{className:`notice`,children:n.disclaimer}),(0,v.jsx)(`p`,{className:`muted`,style:{fontSize:12},children:`Select a location on either map. Both maps share the selected coordinates. Exact location results must come from the scientific raster API, not the displayed image.`})]}),C&&(0,v.jsxs)(`div`,{className:`prediction-error`,role:`alert`,children:[`One or more scientific map layers failed to load. Do not interpret the displayed maps.`,(0,v.jsx)(`button`,{type:`button`,style:{...S,marginLeft:12},onClick:y,children:`Retry`})]}),!w&&!C&&(0,v.jsx)(`p`,{className:`muted`,role:`status`,children:`Loading both scientific map layers...`}),(0,v.jsx)(`div`,{className:`flood-map-grid`,style:{visibility:w?`visible`:`hidden`},children:[`susceptibility`,`applicability`].map(r=>(0,v.jsx)(E,{type:r,metadata:n,opacity:o,selectedLocation:e,registerMap:h,synchronizeMaps:g,onSelect:t,onLayerStatus:b},r))}),(0,v.jsx)(`div`,{className:`notice`,children:`Applicability classes 4 and 5 indicate environmental extrapolation. Applicability is not validated predictive confidence.`}),(0,v.jsxs)(`details`,{className:`panel`,children:[(0,v.jsx)(`summary`,{style:{cursor:`pointer`},children:`Research limitations`}),(0,v.jsx)(`ul`,{style:{lineHeight:1.8,fontSize:13},children:n.limitations.map(e=>(0,v.jsx)(`li`,{children:e},e))})]})]})}var O={1:`#eff3ff`,2:`#bdd7e7`,3:`#6baed6`,4:`#3182bd`,5:`#08519c`},k={1:`#2166ac`,2:`#67a9cf`,3:`#d1d5db`,4:`#ef8a62`,5:`#b2182b`},A=`Research and educational visualization only. Scores are uncalibrated relative flood susceptibility, not flood probabilities, real-time forecasts or official warnings. Applicability is not validated predictive confidence. Low susceptibility does not establish safety.`;function j(e){return!Number.isFinite(e)||e<0?`Unavailable`:e>=1e3?`${(e/1e3).toFixed(2)} km`:`${e.toFixed(1)} m`}function M(e,t=4){return Number.isFinite(e)?e.toFixed(t):`Unavailable`}function N({title:e,value:t,description:n,color:r}){return(0,v.jsxs)(`div`,{className:`flood-analysis-card`,children:[(0,v.jsx)(`span`,{className:`flood-analysis-label`,children:e}),(0,v.jsxs)(`div`,{className:`flood-analysis-value`,children:[r&&(0,v.jsx)(`span`,{"aria-hidden":`true`,className:`flood-analysis-swatch`,style:{background:r}}),t]}),n&&(0,v.jsx)(`p`,{className:`flood-analysis-description`,children:n})]})}function P({label:e,value:t}){return(0,v.jsxs)(`div`,{className:`flood-diagnostic-row`,children:[(0,v.jsx)(`span`,{children:e}),(0,v.jsx)(`strong`,{children:t})]})}function F({selectedLocation:e=null}){let t=e?.latitude,n=e?.longitude,i=Number.isFinite(t)&&Number.isFinite(n)&&t>=-90&&t<=90&&n>=-180&&n<=180,[a,o]=(0,_.useState)(0),[s,c]=(0,_.useState)({key:null,status:`idle`,data:null,error:``}),l=i?`${t}:${n}:${a}`:null;(0,_.useEffect)(()=>{if(!i)return;let e=new AbortController;return r(t,n,{signal:e.signal}).then(t=>{e.signal.aborted||c({key:l,status:`success`,data:t,error:``})}).catch(t=>{e.signal.aborted||c({key:l,status:`error`,data:null,error:t.message||`Unable to retrieve flood research results.`})}),()=>e.abort()},[t,n,i,l]);let u=s.key===l?s:{status:`loading`,data:null,error:``},d=u.data,f=d?.diagnostics;return(0,v.jsxs)(`section`,{className:`panel flood-location-analysis`,"aria-label":`Flood location analysis`,children:[(0,v.jsx)(`style`,{children:`
        .flood-location-analysis {
          margin-top: 18px;
          min-width: 0;
        }

        .flood-analysis-grid {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          gap: 14px;
          margin: 18px 0;
        }

        .flood-analysis-card {
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid #334155;
          border-radius: 10px;
          padding: 18px;
          min-width: 0;
        }

        .flood-analysis-label {
          display: block;
          color: #94a3b8;
          font-size: 12px;
          margin-bottom: 12px;
        }

        .flood-analysis-value {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #e2e8f0;
          font-size: 20px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .flood-analysis-swatch {
          width: 16px;
          height: 16px;
          border: 1px solid #94a3b8;
          border-radius: 4px;
          flex-shrink: 0;
        }

        .flood-analysis-description {
          color: #94a3b8;
          font-size: 12px;
          line-height: 1.6;
          margin-bottom: 0;
        }

        .flood-analysis-warning {
          border: 1px solid #b45309;
          background: rgba(120, 53, 15, 0.2);
          border-radius: 8px;
          padding: 14px;
          color: #fde68a;
          line-height: 1.6;
          margin: 14px 0;
        }

        .flood-diagnostic-row {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid #334155;
          font-size: 13px;
        }

        .flood-diagnostic-row span {
          color: #94a3b8;
        }

        .flood-diagnostic-row strong {
          color: #e2e8f0;
        }

        .flood-analysis-retry {
          padding: 10px 16px;
          background: #11283b;
          color: #e2f7ff;
          border: 1px solid #2a465b;
          border-radius: 8px;
          cursor: pointer;
        }

        @media (max-width: 700px) {
          .flood-analysis-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}),(0,v.jsxs)(`div`,{className:`panel-heading`,children:[(0,v.jsx)(`h3`,{children:`Flood location analysis`}),(0,v.jsx)(`span`,{children:`Scientific raster API`})]}),!i&&(0,v.jsx)(`p`,{className:`muted`,children:`Select a location on either flood map to view its scientific susceptibility and model applicability.`}),i&&(0,v.jsxs)(`p`,{className:`muted`,children:[`Selected coordinates:`,` `,t.toFixed(6),`,`,` `,n.toFixed(6)]}),i&&u.status===`loading`&&(0,v.jsx)(`p`,{role:`status`,className:`muted`,children:`Retrieving scientific raster values...`}),i&&u.status===`error`&&(0,v.jsxs)(`div`,{role:`alert`,children:[(0,v.jsx)(`p`,{className:`prediction-error`,children:u.error}),(0,v.jsx)(`button`,{type:`button`,className:`flood-analysis-retry`,onClick:()=>o(e=>e+1),children:`Retry location analysis`})]}),i&&d?.available===!1&&(0,v.jsxs)(`div`,{className:`notice`,role:`status`,children:[(0,v.jsx)(`strong`,{children:`Outside research coverage`}),(0,v.jsx)(`p`,{children:`No scientific flood raster values are available at this location. This does not establish that the location is safe from flooding.`})]}),i&&d?.available===!0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`div`,{className:`flood-analysis-grid`,children:[(0,v.jsx)(N,{title:`Relative susceptibility score`,value:M(d.susceptibility_score),description:`Uncalibrated score on a 0-1 scale. Not a flood probability.`}),(0,v.jsx)(N,{title:`Susceptibility classification`,value:d.susceptibility_label,color:O[d.susceptibility_class],description:`Descriptive class ${d.susceptibility_class} of 5.`}),(0,v.jsx)(N,{title:`Model applicability`,value:d.applicability_label,color:k[d.applicability_class],description:`Relative support from historical training environments and locations.`}),(0,v.jsx)(N,{title:`Environmental extrapolation`,value:d.environmental_extrapolation?`Present`:`Not flagged`,description:d.environmental_extrapolation?`Substantial caution is required.`:`Not a guarantee of predictive accuracy.`})]}),d.applicability_class===5&&(0,v.jsxs)(`div`,{className:`flood-analysis-warning`,role:`alert`,children:[(0,v.jsx)(`strong`,{children:`Extreme environmental novelty`}),(0,v.jsx)(`p`,{children:`This location has environmental characteristics substantially different from the historical reference data. Do not use this result for safety decisions.`})]}),d.applicability_class===4&&(0,v.jsxs)(`div`,{className:`flood-analysis-warning`,role:`alert`,children:[(0,v.jsx)(`strong`,{children:`Environmental extrapolation`}),(0,v.jsx)(`p`,{children:`The model is being applied beyond its stronger environmental support. Interpret the score with substantial caution.`})]}),d.applicability_class===3&&(0,v.jsx)(`div`,{className:`flood-analysis-warning`,children:`Limited geographic support from historical observations.`}),(0,v.jsxs)(`details`,{style:{marginTop:18},children:[(0,v.jsx)(`summary`,{style:{cursor:`pointer`},children:`Scientific applicability diagnostics`}),(0,v.jsx)(P,{label:`Geographic applicability`,value:f?.geographic_label??`Unavailable`}),(0,v.jsx)(P,{label:`Multivariate applicability`,value:f?.multivariate_label??`Unavailable`}),(0,v.jsx)(P,{label:`Univariate applicability`,value:f?.univariate_label??`Unavailable`}),(0,v.jsx)(P,{label:`Nearest historical observation`,value:j(f?.historical_distance_m)}),(0,v.jsx)(P,{label:`Nearest flood detection`,value:j(f?.positive_distance_m)}),(0,v.jsx)(P,{label:`Nearest satellite non-detection`,value:j(f?.comparison_distance_m)}),(0,v.jsx)(P,{label:`Environmental reference distance`,value:M(f?.multivariate_distance)}),(0,v.jsx)(P,{label:`Scientific raster resolution`,value:`${d.pixel?.resolution_m??90} m`}),(0,v.jsx)(P,{label:`Historical observation period`,value:d.metadata.historical_period}),(0,v.jsx)(P,{label:`Historical observations`,value:d.metadata.historical_observations}),(0,v.jsx)(P,{label:`Historical events`,value:d.metadata.historical_events}),(0,v.jsx)(`p`,{className:`muted`,children:`Satellite non-detection does not establish verified flood absence. Geographic distances refer to historical sample locations, not distances to current floodwater.`})]}),(0,v.jsxs)(`details`,{style:{marginTop:18},children:[(0,v.jsx)(`summary`,{style:{cursor:`pointer`},children:`Scientific warnings and limitations`}),(0,v.jsx)(`ul`,{style:{lineHeight:1.8},children:d.warnings.map((e,t)=>(0,v.jsx)(`li`,{children:e},`warning-${t}`))}),(0,v.jsx)(`ul`,{style:{lineHeight:1.8},children:d.metadata.limitations.map((e,t)=>(0,v.jsx)(`li`,{children:e},`limitation-${t}`))})]})]}),(0,v.jsx)(`div`,{className:`notice`,style:{marginTop:18},children:A})]})}export{D as n,F as t};