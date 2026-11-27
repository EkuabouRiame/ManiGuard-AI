import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{D as r,E as i,S as a,T as o,a as s,c,i as l,l as u,o as d,s as f,u as p}from"./index-wUr64Dy-.js";var m=e(t(),1),h=n(),g=[24.8,93.9],_=`https://maniguard-ai-backend.onrender.com`.replace(/\/+$/,``),v=[[0,[34,211,238]],[.25,[59,130,246]],[.5,[250,204,21]],[.75,[249,115,22]],[1,[239,68,68]]];function y(e){let t=Math.max(0,Math.min(1,e));for(let e=1;e<v.length;e++){let[n,r]=v[e];if(t<=n){let[i,a]=v[e-1],o=(t-i)/(n-i);return`rgb(${a.map((e,t)=>Math.round(e+o*(r[t]-e))).join(`,`)})`}}return`rgb(239,68,68)`}function b(e){let t=String(e||``).trim().toLowerCase();return t===`west imphal`?`imphal west`:t}function x(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&e>=-90&&e<=90&&t>=-180&&t<=180}function S({onLocationSelect:e,selectedLocation:t}){let n=u();return p({click(t){e({latitude:t.latlng.lat,longitude:t.latlng.lng})}}),(0,m.useEffect)(()=>{if(!t)return;let e=[t.latitude,t.longitude];n.getBounds().contains(e)||n.panTo(e)},[n,t]),null}function C({resetCount:e}){let t=u();return(0,m.useEffect)(()=>{e>0&&t.setView(g,8)},[t,e]),null}async function w(e){let t=await fetch(`${_}/api/prediction/boundary`,e);if(!t.ok)throw Error(`Boundary API returned ${t.status}`);let n=await t.json();if(n?.type!==`FeatureCollection`||!Array.isArray(n.features)||n.features.length!==1||n.features[0]?.properties?.shapeName!==`Manipur`)throw Error(`Invalid Manipur boundary response`);return n}async function T(e){let t=await a(e);if(!Array.isArray(t.districts))throw Error(`Invalid district response`);return t.districts}async function E(e){let t=await i(``,e);if(!Array.isArray(t.records))throw Error(`Invalid historical inventory`);return t.records}function D(e,t){let[n,r]=(0,m.useState)(null),[i,a]=(0,m.useState)(!1),[o,s]=(0,m.useState)(``);return(0,m.useEffect)(()=>{if(!e||n!==null){a(!1);return}let i=new AbortController;return a(!0),s(``),t({signal:i.signal}).then(e=>{i.signal.aborted||r(e)}).catch(e=>{i.signal.aborted||s(e.message||`Layer unavailable`)}).finally(()=>{i.signal.aborted||a(!1)}),()=>i.abort()},[e,t,n]),{data:n,loading:i,error:o}}function O({selectedLocation:e,onLocationSelect:t}){let[n,i]=(0,m.useState)(``),[a,o]=(0,m.useState)(!0),[u,p]=(0,m.useState)(!1),[_,v]=(0,m.useState)(!0),[O,k]=(0,m.useState)(.55),[A,j]=(0,m.useState)(0),M=D(!0,T),N=D(a,E),P=D(u,r),F=D(_,w),I=(0,m.useMemo)(()=>(N.data||[]).filter(e=>x(e.latitude,e.longitude)&&(!n||b(e.district)===b(n))),[N.data,n]),L=(0,m.useMemo)(()=>(P.data?.features||[]).filter(e=>{let t=e.geometry?.coordinates,n=e.properties?.score;return e.geometry?.type===`Point`&&Array.isArray(t)&&x(t[1],t[0])&&Number.isFinite(n)&&n>=0&&n<=1}),[P.data]);return(0,h.jsxs)(`section`,{className:`ls-research-map`,children:[(0,h.jsx)(`style`,{children:`
        .ls-research-map {
          min-width: 0;
          padding: 22px;
          background: #0d1e2e;
          border: 1px solid #20394b;
          border-radius: 16px;
          color: #e2e8f0;
        }

        .ls-research-map h2 {
          margin: 0 0 8px;
          font-size: 21px;
        }

        .ls-research-map p {
          color: #94a3b8;
          line-height: 1.6;
          font-size: 14px;
        }

        .ls-map-toolbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          margin: 16px 0;
        }

        .ls-map-toolbar select,
        .ls-map-toolbar button {
          padding: 10px 14px;
          background: #102638;
          color: #e2e8f0;
          border: 1px solid #29465c;
          border-radius: 8px;
          cursor: pointer;
          max-width: 100%;
        }

        .ls-map-controls {
          display: grid;
          gap: 12px;
          margin: 18px 0;
          font-size: 14px;
        }

        .ls-map-controls label {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-wrap: wrap;
          cursor: pointer;
        }

        .ls-map-controls input {
          accent-color: #22d3ee;
        }

        .ls-map-frame {
          width: 100%;
          height: 540px;
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid #29465c;
          background: #081522;
          position: relative;
          z-index: 0;
        }

        .ls-map-legend {
          background: #081522;
          border: 1px solid #20394b;
          border-radius: 10px;
          padding: 14px;
          margin-top: 16px;
          font-size: 13px;
        }

        .ls-map-gradient {
          height: 10px;
          border-radius: 5px;
          margin: 12px 0 6px;
          background: linear-gradient(
            to right,
            #22d3ee,
            #3b82f6,
            #facc15,
            #f97316,
            #ef4444
          );
        }

        .ls-map-axis {
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
        }

        .ls-map-error {
          color: #fca5a5;
          padding: 10px;
          background: #351b26;
          border-radius: 8px;
          margin: 8px 0;
        }

        .ls-map-popup {
          color: #172b3a;
          min-width: 150px;
        }

        .ls-map-popup p {
          color: #334155;
          margin: 6px 0;
          font-size: 12px;
        }

        @media (max-width: 700px) {
          .ls-research-map {
            padding: 14px;
          }

          .ls-map-frame {
            height: 420px;
          }
        }
      `}),(0,h.jsx)(`h2`,{children:`Interactive landslide research map`}),(0,h.jsx)(`p`,{children:`Explore historical landslide records and the experimental V4-A susceptibility grid. Click a map location to analyze its environmental predictors.`}),(0,h.jsxs)(`div`,{className:`ls-map-toolbar`,children:[(0,h.jsx)(`label`,{htmlFor:`ls-district`,children:`District:`}),(0,h.jsxs)(`select`,{id:`ls-district`,value:n,onChange:e=>i(e.target.value),children:[(0,h.jsx)(`option`,{value:``,children:`All Manipur`}),(M.data||[]).map(e=>(0,h.jsx)(`option`,{value:e,children:e},e))]}),(0,h.jsx)(`button`,{type:`button`,onClick:()=>j(e=>e+1),children:`Reset map view`})]}),(0,h.jsxs)(`div`,{className:`ls-map-controls`,children:[(0,h.jsxs)(`label`,{children:[(0,h.jsx)(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),`Show historical landslides`,a&&(0,h.jsx)(`small`,{children:N.loading?`Loading...`:N.error?`Unavailable`:`${I.length} displayed records`})]}),(0,h.jsxs)(`label`,{children:[(0,h.jsx)(`input`,{type:`checkbox`,checked:u,onChange:e=>p(e.target.checked)}),`Show landslide susceptibility heatmap`,u&&(0,h.jsx)(`small`,{children:P.loading?`Loading...`:P.error?`Unavailable`:`${L.length} sampled points`})]}),(0,h.jsxs)(`label`,{children:[(0,h.jsx)(`input`,{type:`checkbox`,checked:_,onChange:e=>v(e.target.checked)}),`Show Manipur state boundary`]}),u&&(0,h.jsxs)(`label`,{children:[`Grid opacity: `,Math.round(O*100),`%`,(0,h.jsx)(`input`,{type:`range`,min:`0.1`,max:`1`,step:`0.05`,value:O,onChange:e=>k(Number(e.target.value))})]})]}),[M.error,a&&N.error,u&&P.error,_&&F.error].filter(Boolean).map((e,t)=>(0,h.jsx)(`div`,{className:`ls-map-error`,role:`alert`,children:e},t)),(0,h.jsx)(`div`,{className:`ls-map-frame`,children:(0,h.jsxs)(d,{center:g,zoom:8,scrollWheelZoom:!1,preferCanvas:!0,style:{width:`100%`,height:`100%`},children:[(0,h.jsx)(l,{attribution:`© OpenStreetMap contributors`,url:`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`}),u&&L.map((e,t)=>{let[n,r]=e.geometry.coordinates;return(0,h.jsx)(c,{center:[r,n],radius:7,interactive:!1,bubblingMouseEvents:!1,pathOptions:{stroke:!1,fillColor:y(e.properties.score),fillOpacity:O}},`grid-${t}`)}),_&&F.data&&(0,h.jsx)(f,{data:F.data,interactive:!1,bubblingMouseEvents:!1,style:{color:`#22d3ee`,weight:3,opacity:.95,fill:!1,dashArray:`7 5`}}),a&&I.map(e=>(0,h.jsx)(c,{center:[e.latitude,e.longitude],radius:5,bubblingMouseEvents:!1,pathOptions:{color:`#ff9b59`,fillColor:`#f97316`,fillOpacity:.8,weight:1},children:(0,h.jsx)(s,{children:(0,h.jsxs)(`div`,{className:`ls-map-popup`,children:[(0,h.jsx)(`strong`,{children:e.slide_name||`Historical landslide`}),(0,h.jsxs)(`p`,{children:[`District: `,e.district||`Unknown`]}),(0,h.jsxs)(`p`,{children:[`Location: `,e.location||`Not recorded`]}),(0,h.jsxs)(`p`,{children:[`Movement: `,e.movement_type||`Not recorded`]}),(0,h.jsxs)(`p`,{children:[`Material: `,e.material||`Not recorded`]}),(0,h.jsxs)(`p`,{children:[`GSI slide no.: `,e.slide_no||`Not recorded`]}),(0,h.jsx)(`small`,{children:`Historical inventory only. Not a live warning.`})]})})},`${e.slide_no}-${e.id}`)),e&&(0,h.jsx)(c,{center:[e.latitude,e.longitude],radius:9,interactive:!1,pathOptions:{color:`#ffffff`,fillColor:`#22d3ee`,fillOpacity:1,weight:3}}),(0,h.jsx)(S,{selectedLocation:e,onLocationSelect:t}),(0,h.jsx)(C,{resetCount:A})]})}),(0,h.jsxs)(`div`,{className:`ls-map-legend`,children:[(0,h.jsx)(`strong`,{children:`Map legend`}),a&&(0,h.jsxs)(`p`,{children:[(0,h.jsx)(`span`,{style:{color:`#f97316`},children:`?`}),` `,`Historical landslide inventory`]}),_&&(0,h.jsxs)(`p`,{children:[(0,h.jsx)(`span`,{style:{color:`#22d3ee`},children:`- - -`}),` `,`Manipur administrative outline`]}),e&&(0,h.jsxs)(`p`,{children:[(0,h.jsx)(`span`,{style:{color:`#22d3ee`},children:`?`}),` `,`Selected analysis location`]}),u&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`strong`,{children:`Relative susceptibility score`}),(0,h.jsx)(`div`,{className:`ls-map-gradient`}),(0,h.jsxs)(`div`,{className:`ls-map-axis`,children:[(0,h.jsx)(`span`,{children:`0.00`}),(0,h.jsx)(`span`,{children:`0.25`}),(0,h.jsx)(`span`,{children:`0.50`}),(0,h.jsx)(`span`,{children:`0.75`}),(0,h.jsx)(`span`,{children:`1.00`})]}),(0,h.jsx)(`p`,{children:`Sampled model outputs, not continuous validated hazard zones or flood predictions.`})]})]}),(0,h.jsx)(`p`,{children:`District filtering applies to historical inventory records only. The susceptibility grid remains statewide. Displayed inventory is limited by the existing API.`}),(0,h.jsx)(`p`,{style:{color:`#fcd34d`},children:`Research visualization only. Susceptibility scores are not calibrated probabilities or official warnings. Low scores do not establish safety.`})]})}var k=[[`elevation_m`,`Elevation`,`m`],[`slope_deg`,`Slope`,`?`],[`roughness_m`,`Terrain roughness`,`m`],[`curvature_per_m`,`Curvature`,`1/m`],[`aspect_sin`,`Aspect sine`,``],[`aspect_cos`,`Aspect cosine`,``],[`rain_annual_std_mm`,`Rainfall variability`,`mm`]];function A({selectedLocation:e,onLocationSelect:t}){let[n,r]=(0,m.useState)(``),[i,a]=(0,m.useState)(``),[s,c]=(0,m.useState)(null),[l,u]=(0,m.useState)(!1),[d,f]=(0,m.useState)(``),[p,g]=(0,m.useState)(``);(0,m.useEffect)(()=>{if(c(null),f(``),g(``),!e){r(``),a(``),u(!1);return}let{latitude:t,longitude:n}=e;r(String(t)),a(String(n)),u(!0);let i=new AbortController;return o(t,n,{signal:i.signal}).then(e=>{if(!i.signal.aborted){if(e?.model!==`landslide_rf_v4a`||!Number.isFinite(e.score)||e.score<0||e.score>1||e.operational_warning!==!1||!e.features||!k.every(([t])=>Number.isFinite(e.features[t])))throw Error(`Invalid research model response`);c(e)}}).catch(e=>{i.signal.aborted||f(e.message||`Analysis unavailable`)}).finally(()=>{i.signal.aborted||u(!1)}),()=>i.abort()},[e]);function _(e){e.preventDefault(),g(``);let r=Number(n),a=Number(i);!n.trim()||!i.trim()||!Number.isFinite(r)||!Number.isFinite(a)||r<-90||r>90||a<-180||a>180?g(`Enter valid geographic coordinates.`):t({latitude:r,longitude:a})}function v(e,t){return Number.isFinite(t)?t.toFixed(e===`curvature_per_m`?6:e.startsWith(`aspect_`)?4:2):`Unavailable`}return(0,h.jsxs)(`section`,{className:`ls-location-analysis`,children:[(0,h.jsx)(`style`,{children:`
        .ls-location-analysis {
          background: #0d1e2e;
          border: 1px solid #20394b;
          border-radius: 16px;
          padding: 22px;
          color: #e2e8f0;
          min-width: 0;
        }
        .ls-location-analysis h2 {
          font-size: 21px;
          margin: 0 0 8px;
        }
        .ls-location-analysis p {
          line-height: 1.6;
          color: #94a3b8;
        }
        .ls-coordinate-grid,
        .ls-feature-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin: 16px 0;
        }
        .ls-location-analysis label {
          display: flex;
          flex-direction: column;
          gap: 7px;
          color: #94a3b8;
          font-size: 13px;
        }
        .ls-location-analysis input {
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid #29465c;
          border-radius: 8px;
          background: #081522;
          color: #e2e8f0;
        }
        .ls-analysis-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .ls-analysis-actions button {
          border: 1px solid #29465c;
          background: #102638;
          color: #e2e8f0;
          padding: 11px 16px;
          border-radius: 8px;
          cursor: pointer;
        }
        .ls-analysis-actions button[type="submit"] {
          background: #0891b2;
          color: white;
          border-color: #0891b2;
        }
        .ls-score-panel {
          background: #081522;
          border: 1px solid #20394b;
          padding: 18px;
          border-radius: 12px;
          margin-top: 20px;
        }
        .ls-score-value {
          font-size: 36px;
          font-weight: 700;
          color: #22d3ee;
          margin: 12px 0;
        }
        .ls-score-track {
          height: 9px;
          background: #26394c;
          border-radius: 8px;
          overflow: hidden;
        }
        .ls-score-fill {
          height: 100%;
          background: #22d3ee;
        }
        .ls-score-axis {
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
          font-size: 12px;
          margin-top: 7px;
        }
        .ls-feature-card {
          background: #112638;
          border: 1px solid #20394b;
          border-radius: 10px;
          padding: 14px;
          overflow-wrap: anywhere;
        }
        .ls-feature-card small {
          display: block;
          color: #94a3b8;
          margin-bottom: 8px;
        }
        .ls-feature-card strong {
          color: #e2e8f0;
          font-size: 17px;
        }
        .ls-analysis-warning {
          background: #292416;
          color: #fcd34d;
          border: 1px solid #59461c;
          border-radius: 9px;
          padding: 14px;
          font-size: 13px;
          line-height: 1.6;
          margin-top: 18px;
        }
        .ls-analysis-error {
          color: #fca5a5;
          background: #351b26;
          border-radius: 8px;
          padding: 12px;
          margin-top: 12px;
        }
        @media (max-width: 480px) {
          .ls-location-analysis {
            padding: 15px;
          }
          .ls-coordinate-grid,
          .ls-feature-grid {
            grid-template-columns: 1fr;
          }
        }
      `}),(0,h.jsx)(`h2`,{children:`Location-based landslide analysis`}),(0,h.jsx)(`p`,{children:`Select a location on the map or enter geographic coordinates to query the experimental V4-A model.`}),(0,h.jsxs)(`form`,{onSubmit:_,children:[(0,h.jsxs)(`div`,{className:`ls-coordinate-grid`,children:[(0,h.jsxs)(`label`,{children:[`Latitude`,(0,h.jsx)(`input`,{type:`number`,step:`any`,min:`-90`,max:`90`,required:!0,value:n,onChange:e=>r(e.target.value),placeholder:`24.975`})]}),(0,h.jsxs)(`label`,{children:[`Longitude`,(0,h.jsx)(`input`,{type:`number`,step:`any`,min:`-180`,max:`180`,required:!0,value:i,onChange:e=>a(e.target.value),placeholder:`93.499`})]})]}),(0,h.jsxs)(`div`,{className:`ls-analysis-actions`,children:[(0,h.jsx)(`button`,{type:`submit`,children:`Analyze location`}),(0,h.jsx)(`button`,{type:`button`,onClick:()=>t(null),children:`Clear selection`})]})]}),p&&(0,h.jsx)(`div`,{className:`ls-analysis-error`,role:`alert`,children:p}),(0,h.jsxs)(`div`,{"aria-live":`polite`,children:[l&&(0,h.jsx)(`p`,{children:`Analyzing selected location...`}),d&&(0,h.jsx)(`div`,{className:`ls-analysis-error`,role:`alert`,children:d}),!e&&!l&&(0,h.jsx)(`p`,{children:`No location selected.`}),s&&!l&&!d&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(`div`,{className:`ls-score-panel`,children:[(0,h.jsx)(`small`,{children:`Experimental relative susceptibility`}),(0,h.jsx)(`div`,{className:`ls-score-value`,children:s.score.toFixed(4)}),(0,h.jsx)(`div`,{className:`ls-score-track`,children:(0,h.jsx)(`div`,{className:`ls-score-fill`,style:{width:`${s.score*100}%`}})}),(0,h.jsxs)(`div`,{className:`ls-score-axis`,children:[(0,h.jsx)(`span`,{children:`0.0`}),(0,h.jsx)(`span`,{children:`Relative score`}),(0,h.jsx)(`span`,{children:`1.0`})]}),(0,h.jsxs)(`p`,{children:[`Analyzed coordinates:`,` `,s.latitude.toFixed(6),`,`,` `,s.longitude.toFixed(6)]}),(0,h.jsx)(`p`,{children:`Model: Random Forest V4-A`})]}),(0,h.jsx)(`h3`,{children:`Environmental predictors`}),(0,h.jsx)(`div`,{className:`ls-feature-grid`,children:k.map(([e,t,n])=>(0,h.jsxs)(`div`,{className:`ls-feature-card`,children:[(0,h.jsx)(`small`,{children:t}),(0,h.jsxs)(`strong`,{children:[v(e,s.features[e]),` `,n]})]},e))}),(0,h.jsxs)(`p`,{children:[`Historical rainfall period:`,` `,s.historical_rainfall_period]}),(0,h.jsx)(`p`,{children:s.interpretation})]})]}),(0,h.jsxs)(`div`,{className:`ls-analysis-warning`,children:[(0,h.jsx)(`strong`,{children:`Research limitations`}),(0,h.jsx)(`br`,{}),`This score is an uncalibrated relative landslide susceptibility measure. It is not an absolute landslide probability, real-time forecast or official disaster warning. A low score does not establish safety. Do not use this result for emergency decisions.`]})]})}export{O as n,A as t};