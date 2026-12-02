import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{_ as r,g as i,v as a,y as o}from"./index-Dfe2swck.js";import{t as s}from"./shield-check-CsuXPrp4.js";import{t as c}from"./info-DbMDGSvE.js";import{n as l,t as u}from"./LandslideLocationAnalysis-BGfpPuY1.js";var d=e(t(),1),f=n(),p=[{label:`Research model`,value:`RF V4-A`,detail:`Random Forest classifier`,icon:i},{label:`Study area`,value:`Manipur`,detail:`Regional susceptibility research`,icon:r},{label:`Environmental predictors`,value:`7 Features`,detail:`Terrain and rainfall variability`,icon:a},{label:`Model status`,value:`Experimental`,detail:`Research and educational use`,icon:o}];function m(){let[e,t]=(0,d.useState)(null),n=(0,d.useCallback)(e=>{e===null?t(null):!Number.isFinite(e?.latitude)||!Number.isFinite(e?.longitude)||e.latitude<-90||e.latitude>90||e.longitude<-180||e.longitude>180||t({latitude:e.latitude,longitude:e.longitude})},[]);return(0,f.jsxs)(`main`,{className:`ls-dashboard`,children:[(0,f.jsx)(`style`,{children:`
        .ls-dashboard {
          width: 100%;
          min-width: 0;
          color: #e2e8f0;
        }

        .ls-dashboard-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 18px;
          margin-bottom: 24px;
        }

        .ls-dashboard-heading {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .ls-dashboard-icon {
          width: 58px;
          height: 58px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 15px;
          color: #22d3ee;
          background: #103244;
          border: 1px solid #245468;
        }

        .ls-dashboard-heading h1 {
          font-size: clamp(24px, 3vw, 32px);
          margin: 0 0 6px;
          color: #f1f5f9;
        }

        .ls-dashboard-heading p {
          margin: 0;
          color: #94a3b8;
          font-size: 14px;
          line-height: 1.6;
        }

        .ls-dashboard-status {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          border-radius: 9px;
          color: #22d3ee;
          background: #102d3b;
          border: 1px solid #245468;
          font-size: 13px;
        }

        .ls-dashboard-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .ls-dashboard-stat {
          min-width: 0;
          background: #0d1e2e;
          border: 1px solid #20394b;
          border-radius: 14px;
          padding: 20px;
        }

        .ls-dashboard-stat svg {
          color: #22d3ee;
          margin-bottom: 12px;
        }

        .ls-dashboard-stat p {
          color: #94a3b8;
          font-size: 13px;
          margin: 0 0 8px;
        }

        .ls-dashboard-stat h2 {
          font-size: 22px;
          color: #f1f5f9;
          margin: 0 0 8px;
          overflow-wrap: anywhere;
        }

        .ls-dashboard-stat small {
          color: #94a3b8;
          font-size: 12px;
          line-height: 1.5;
        }

        .ls-dashboard-content {
          display: grid;
          grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
          align-items: start;
          gap: 20px;
        }

        .ls-dashboard-content > * {
          min-width: 0;
        }

        .ls-dashboard-notice {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #292416;
          border: 1px solid #59461c;
          border-radius: 12px;
          padding: 17px;
          margin-bottom: 24px;
          color: #fcd34d;
        }

        .ls-dashboard-notice svg {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .ls-dashboard-notice p {
          margin: 5px 0 0;
          font-size: 13px;
          line-height: 1.7;
        }

        .ls-dashboard-methodology {
          background: #0d1e2e;
          border: 1px solid #20394b;
          border-radius: 16px;
          padding: 24px;
          margin-top: 24px;
        }

        .ls-dashboard-methodology h2 {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 16px;
          font-size: 20px;
        }

        .ls-dashboard-methodology h2 svg {
          color: #22d3ee;
        }

        .ls-methodology-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .ls-methodology-card {
          background: #081522;
          border: 1px solid #20394b;
          border-radius: 10px;
          padding: 17px;
        }

        .ls-methodology-card h3 {
          font-size: 15px;
          margin: 0 0 8px;
          color: #e2e8f0;
        }

        .ls-methodology-card p {
          margin: 0;
          font-size: 13px;
          color: #94a3b8;
          line-height: 1.7;
        }

        @media (max-width: 1200px) {
          .ls-dashboard-content {
            grid-template-columns: minmax(0, 1fr);
          }

          .ls-dashboard-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .ls-dashboard-stats {
            gap: 10px;
          }

          .ls-dashboard-stat {
            padding: 14px;
          }

          .ls-dashboard-stat h2 {
            font-size: 18px;
          }

          .ls-methodology-grid {
            grid-template-columns: minmax(0, 1fr);
          }

          .ls-dashboard-methodology {
            padding: 16px;
          }

          .ls-dashboard-icon {
            width: 44px;
            height: 44px;
          }
        }
      `}),(0,f.jsxs)(`header`,{className:`ls-dashboard-header`,children:[(0,f.jsxs)(`div`,{className:`ls-dashboard-heading`,children:[(0,f.jsx)(`div`,{className:`ls-dashboard-icon`,children:(0,f.jsx)(i,{size:30})}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h1`,{children:`Landslide Analysis`}),(0,f.jsx)(`p`,{children:`AI-assisted landslide susceptibility research for Manipur`})]})]}),(0,f.jsxs)(`div`,{className:`ls-dashboard-status`,children:[(0,f.jsx)(s,{size:17}),`Experimental research`]})]}),(0,f.jsx)(`section`,{className:`ls-dashboard-stats`,"aria-label":`Landslide model overview`,children:p.map(({label:e,value:t,detail:n,icon:r})=>(0,f.jsxs)(`article`,{className:`ls-dashboard-stat`,children:[(0,f.jsx)(r,{size:23}),(0,f.jsx)(`p`,{children:e}),(0,f.jsx)(`h2`,{children:t}),(0,f.jsx)(`small`,{children:n})]},e))}),(0,f.jsxs)(`div`,{className:`ls-dashboard-notice`,children:[(0,f.jsx)(c,{size:21}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`strong`,{children:`Research and educational use only`}),(0,f.jsx)(`p`,{children:`This system displays experimental relative landslide susceptibility. It does not predict when a landslide will occur and is not an official disaster warning system.`})]})]}),(0,f.jsxs)(`div`,{className:`ls-dashboard-content`,children:[(0,f.jsx)(l,{selectedLocation:e,onLocationSelect:n}),(0,f.jsx)(u,{selectedLocation:e,onLocationSelect:n})]}),(0,f.jsxs)(`section`,{className:`ls-dashboard-methodology`,children:[(0,f.jsxs)(`h2`,{children:[(0,f.jsx)(a,{size:21}),`Research methodology`]}),(0,f.jsxs)(`div`,{className:`ls-methodology-grid`,children:[(0,f.jsxs)(`article`,{className:`ls-methodology-card`,children:[(0,f.jsx)(`h3`,{children:`Historical landslide inventory`}),(0,f.jsx)(`p`,{children:`Historical mapped landslide records provide observations for research and geographic visualization. They are not live incidents.`})]}),(0,f.jsxs)(`article`,{className:`ls-methodology-card`,children:[(0,f.jsx)(`h3`,{children:`Random Forest V4-A`}),(0,f.jsx)(`p`,{children:`The existing trained model estimates relative susceptibility using seven environmental predictors. Scores are not calibrated landslide probabilities.`})]}),(0,f.jsxs)(`article`,{className:`ls-methodology-card`,children:[(0,f.jsx)(`h3`,{children:`Environmental predictors`}),(0,f.jsx)(`p`,{children:`Elevation, slope, terrain roughness, curvature, aspect sine, aspect cosine and historical annual rainfall variability.`})]}),(0,f.jsxs)(`article`,{className:`ls-methodology-card`,children:[(0,f.jsx)(`h3`,{children:`Research limitations`}),(0,f.jsx)(`p`,{children:`Spatial generalization remains uncertain. Sampled susceptibility points do not establish continuous validated hazard zones. Independent external validation is required before operational use.`})]})]})]})]})}export{m as default};