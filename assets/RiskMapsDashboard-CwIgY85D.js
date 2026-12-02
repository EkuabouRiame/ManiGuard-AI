import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{_ as r,b as i,g as a}from"./index-Dfe2swck.js";import{t as o}from"./waves-horizontal-CY8T1moP.js";import{t as s}from"./shield-exclamation-point-E29z-wR6.js";import{t as c}from"./info-DbMDGSvE.js";import{n as l,t as u}from"./map-pin-jbECfQA_.js";import{n as d,t as f}from"./LandslideLocationAnalysis-BGfpPuY1.js";import{n as p,t as m}from"./FloodLocationAnalysis-C3XJqa3e.js";var h={name:`layers`,size:24,node:[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]],aliases:[`layers-3`]};h.node;var g=i(h),_=e(t(),1),v=n(),y=[{id:`landslide`,label:`Landslide`,icon:a},{id:`flood`,label:`Flood`,icon:o},{id:`both`,label:`Compare both`,icon:g}];function b({selectedLocation:e=null,onLocationSelect:t}){let[n,r]=(0,_.useState)(`both`),i=n===`landslide`||n===`both`,s=n===`flood`||n===`both`;return(0,v.jsxs)(`section`,{className:`risk-map-panel`,children:[(0,v.jsx)(`style`,{children:`
        .risk-map-panel {
          width: 100%;
          min-width: 0;
          color: #e2e8f0;
        }

        .risk-map-panel-header {
          background: #0d1e2e;
          border: 1px solid #20394b;
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 20px;
        }

        .risk-map-panel-header h2 {
          margin: 0 0 10px;
          font-size: 21px;
        }

        .risk-map-panel-header p {
          color: #94a3b8;
          font-size: 14px;
          line-height: 1.7;
          margin: 8px 0;
        }

        .risk-map-mode-controls {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 18px 0;
        }

        .risk-map-mode-controls button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 12px 17px;
          border: 1px solid #29465c;
          border-radius: 9px;
          background: #102638;
          color: #94a3b8;
          font-size: 14px;
          cursor: pointer;
        }

        .risk-map-mode-controls button[aria-pressed="true"] {
          background: #123b4c;
          color: #22d3ee;
          border-color: #0891b2;
        }

        .risk-map-selected-location {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          background: #081522;
          border: 1px solid #20394b;
          border-radius: 10px;
          padding: 15px;
        }

        .risk-map-selected-location svg {
          color: #22d3ee;
          flex-shrink: 0;
        }

        .risk-map-selected-location div {
          flex: 1;
          min-width: 150px;
        }

        .risk-map-selected-location small {
          display: block;
          color: #94a3b8;
          margin-bottom: 5px;
        }

        .risk-map-selected-location strong {
          font-size: 14px;
          overflow-wrap: anywhere;
        }

        .risk-map-selected-location button {
          background: #102638;
          color: #e2e8f0;
          border: 1px solid #29465c;
          border-radius: 8px;
          padding: 9px 13px;
          cursor: pointer;
        }

        .risk-map-selected-location button:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .risk-map-sections {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 24px;
        }

        .risk-map-section {
          min-width: 0;
        }

        .risk-map-section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 14px;
          font-size: 19px;
        }

        .risk-map-section-title svg {
          color: #22d3ee;
        }

        .risk-map-scientific-notice {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 15px;
          border: 1px solid #59461c;
          border-radius: 10px;
          background: #292416;
          color: #fcd34d;
          margin-top: 20px;
          font-size: 13px;
          line-height: 1.7;
        }

        .risk-map-scientific-notice svg {
          flex-shrink: 0;
          margin-top: 3px;
        }

        @media (max-width: 600px) {
          .risk-map-panel-header {
            padding: 15px;
          }

          .risk-map-mode-controls {
            gap: 8px;
          }

          .risk-map-mode-controls button {
            flex: 1 1 auto;
            padding: 10px;
            font-size: 12px;
          }
        }
      `}),(0,v.jsxs)(`header`,{className:`risk-map-panel-header`,children:[(0,v.jsx)(`h2`,{children:`Multi-hazard research maps`}),(0,v.jsx)(`p`,{children:`Explore landslide and flood susceptibility using the existing research models for Manipur. Select a location on any map to share its coordinates across the analysis modules.`}),(0,v.jsx)(`div`,{className:`risk-map-mode-controls`,role:`group`,"aria-label":`Hazard map viewing mode`,children:y.map(({id:e,label:t,icon:i})=>(0,v.jsxs)(`button`,{type:`button`,"aria-pressed":n===e,onClick:()=>r(e),children:[(0,v.jsx)(i,{size:17}),t]},e))}),(0,v.jsxs)(`div`,{className:`risk-map-selected-location`,children:[(0,v.jsx)(u,{size:23}),(0,v.jsxs)(`div`,{"aria-live":`polite`,children:[(0,v.jsx)(`small`,{children:`Shared selected location`}),(0,v.jsx)(`strong`,{children:e?`${e.latitude.toFixed(6)}, ${e.longitude.toFixed(6)}`:`Click a map to select a location`})]}),(0,v.jsx)(`button`,{type:`button`,disabled:!e,onClick:()=>t(null),children:`Clear selection`})]})]}),(0,v.jsxs)(`div`,{className:`risk-map-sections`,children:[i&&(0,v.jsxs)(`section`,{className:`risk-map-section`,children:[(0,v.jsxs)(`h3`,{className:`risk-map-section-title`,children:[(0,v.jsx)(a,{size:21}),`Landslide susceptibility - RF V4-A`]}),(0,v.jsx)(d,{selectedLocation:e,onLocationSelect:t})]}),s&&(0,v.jsxs)(`section`,{className:`risk-map-section`,children:[(0,v.jsxs)(`h3`,{className:`risk-map-section-title`,children:[(0,v.jsx)(o,{size:21}),`Flood susceptibility and applicability - RF V2`]}),(0,v.jsx)(p,{selectedLocation:e,onSelect:t})]})]}),(0,v.jsxs)(`div`,{className:`risk-map-scientific-notice`,children:[(0,v.jsx)(c,{size:19}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`strong`,{children:`Scientific interpretation`}),(0,v.jsx)(`br`,{}),`Landslide susceptibility is represented by sampled model outputs. Flood susceptibility must be interpreted alongside model applicability. The two models have different training data and scientific limitations. Their scores must not be combined into an overall disaster probability. These maps are not real-time forecasts or official warnings. Low susceptibility does not establish safety.`]})]})]})}function x({selectedLocation:e=null,onLocationSelect:t}){return(0,v.jsxs)(`section`,{className:`risk-location-analysis`,children:[(0,v.jsx)(`style`,{children:`
        .risk-location-analysis {
          width: 100%;
          min-width: 0;
          color: #e2e8f0;
          margin-top: 24px;
        }

        .risk-location-header {
          background: #0d1e2e;
          border: 1px solid #20394b;
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 20px;
        }

        .risk-location-heading {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .risk-location-heading svg {
          color: #22d3ee;
          flex-shrink: 0;
        }

        .risk-location-heading h2 {
          font-size: 21px;
          margin: 0;
        }

        .risk-location-header p {
          font-size: 14px;
          line-height: 1.7;
          color: #94a3b8;
          margin: 12px 0;
        }

        .risk-location-coordinates {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin-top: 16px;
        }

        .risk-location-coordinate {
          padding: 15px;
          background: #081522;
          border: 1px solid #20394b;
          border-radius: 10px;
        }

        .risk-location-coordinate small {
          display: block;
          color: #94a3b8;
          margin-bottom: 7px;
          font-size: 12px;
        }

        .risk-location-coordinate strong {
          font-size: 18px;
          color: #e2e8f0;
          overflow-wrap: anywhere;
        }

        .risk-location-results {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          align-items: start;
          gap: 20px;
        }

        .risk-location-result {
          min-width: 0;
        }

        .risk-location-result h3 {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 14px;
          font-size: 18px;
        }

        .risk-location-result h3 svg {
          color: #22d3ee;
          flex-shrink: 0;
        }

        .risk-location-result.flood h3 svg {
          color: #60a5fa;
        }

        .risk-location-notice {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #292416;
          border: 1px solid #59461c;
          border-radius: 12px;
          padding: 17px;
          margin-top: 20px;
          color: #fcd34d;
          font-size: 13px;
          line-height: 1.7;
        }

        .risk-location-notice svg {
          flex-shrink: 0;
          margin-top: 3px;
        }

        @media (max-width: 1200px) {
          .risk-location-results {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        @media (max-width: 600px) {
          .risk-location-header {
            padding: 15px;
          }

          .risk-location-heading h2 {
            font-size: 18px;
          }

          .risk-location-coordinate {
            padding: 12px;
          }

          .risk-location-coordinate strong {
            font-size: 15px;
          }
        }
      `}),(0,v.jsxs)(`header`,{className:`risk-location-header`,children:[(0,v.jsxs)(`div`,{className:`risk-location-heading`,children:[(0,v.jsx)(u,{size:25}),(0,v.jsx)(`h2`,{children:`Comparative location analysis`})]}),(0,v.jsx)(`p`,{children:`Select a location on any research map or enter coordinates in the landslide analysis form below. Both models will independently analyze the same selected location.`}),(0,v.jsxs)(`div`,{className:`risk-location-coordinates`,"aria-live":`polite`,children:[(0,v.jsxs)(`div`,{className:`risk-location-coordinate`,children:[(0,v.jsx)(`small`,{children:`Selected latitude`}),(0,v.jsx)(`strong`,{children:e?e.latitude.toFixed(6):`Not selected`})]}),(0,v.jsxs)(`div`,{className:`risk-location-coordinate`,children:[(0,v.jsx)(`small`,{children:`Selected longitude`}),(0,v.jsx)(`strong`,{children:e?e.longitude.toFixed(6):`Not selected`})]})]})]}),(0,v.jsxs)(`div`,{className:`risk-location-results`,children:[(0,v.jsxs)(`section`,{className:`risk-location-result`,children:[(0,v.jsxs)(`h3`,{children:[(0,v.jsx)(a,{size:21}),`Landslide model - RF V4-A`]}),(0,v.jsx)(f,{selectedLocation:e,onLocationSelect:t})]}),(0,v.jsxs)(`section`,{className:`risk-location-result flood`,children:[(0,v.jsxs)(`h3`,{children:[(0,v.jsx)(o,{size:21}),`Flood model - RF V2`]}),(0,v.jsx)(m,{selectedLocation:e})]})]}),(0,v.jsxs)(`div`,{className:`risk-location-notice`,children:[(0,v.jsx)(c,{size:21}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`strong`,{children:`Interpret the models independently`}),(0,v.jsx)(`br`,{}),`Both models produce uncalibrated relative susceptibility scores. Their scores are not directly comparable disaster probabilities. Flood susceptibility must be interpreted alongside model applicability. Applicability is not validated predictive confidence. Neither model establishes that a location is safe or predicts when a disaster will occur. Do not use these results for emergency decisions.`]})]})]})}var S=[{title:`Landslide model`,value:`RF V4-A`,description:`7 environmental predictors`,icon:a,color:`#22d3ee`},{title:`Flood model`,value:`RF V2`,description:`6 terrain and hydrology predictors`,icon:o,color:`#60a5fa`},{title:`Study area`,value:`Manipur`,description:`Multi-hazard research mapping`,icon:r,color:`#34d399`},{title:`System scope`,value:`Research only`,description:`Not an operational warning system`,icon:s,color:`#fbbf24`}];function C(){let[e,t]=(0,_.useState)(null),n=(0,_.useCallback)(e=>{if(e===null){t(null);return}let n=e?.latitude,r=e?.longitude;!Number.isFinite(n)||!Number.isFinite(r)||n<-90||n>90||r<-180||r>180||t(e=>e?.latitude===n&&e?.longitude===r?e:{latitude:n,longitude:r})},[]);return(0,v.jsxs)(`main`,{className:`risk-dashboard`,children:[(0,v.jsx)(`style`,{children:`
        .risk-dashboard {
          width: 100%;
          min-width: 0;
          color: #e2e8f0;
          padding-bottom: 24px;
        }

        .risk-dashboard-hero {
          background: linear-gradient(
            135deg,
            #102b3e,
            #0b1b2b 70%
          );
          border: 1px solid #20394b;
          border-radius: 18px;
          padding: 28px;
          margin-bottom: 22px;
        }

        .risk-dashboard-title {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .risk-dashboard-title-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 54px;
          height: 54px;
          border-radius: 13px;
          background: #123b4c;
          color: #22d3ee;
          flex-shrink: 0;
        }

        .risk-dashboard-title h1 {
          font-size: 28px;
          line-height: 1.3;
          margin: 0;
          color: #f1f5f9;
        }

        .risk-dashboard-subtitle {
          color: #94a3b8;
          font-size: 13px;
          margin-top: 5px;
        }

        .risk-dashboard-description {
          max-width: 850px;
          color: #b0c1d1;
          font-size: 14px;
          line-height: 1.8;
          margin: 20px 0 0;
        }

        .risk-dashboard-cards {
          display: grid;
          grid-template-columns:
            repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .risk-dashboard-card {
          background: #0d1e2e;
          border: 1px solid #20394b;
          border-radius: 13px;
          padding: 20px;
          min-width: 0;
        }

        .risk-dashboard-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          color: #94a3b8;
          font-size: 13px;
        }

        .risk-dashboard-card-value {
          margin-top: 16px;
          font-size: 23px;
          font-weight: 700;
          overflow-wrap: anywhere;
        }

        .risk-dashboard-card-description {
          margin-top: 9px;
          color: #94a3b8;
          font-size: 12px;
          line-height: 1.6;
        }

        .risk-dashboard-methodology {
          margin-top: 26px;
          background: #0d1e2e;
          border: 1px solid #20394b;
          border-radius: 15px;
          padding: 23px;
        }

        .risk-dashboard-methodology h2 {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 18px;
          font-size: 20px;
        }

        .risk-dashboard-methodology h2 svg {
          color: #22d3ee;
          flex-shrink: 0;
        }

        .risk-dashboard-method-grid {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .risk-dashboard-method {
          background: #081522;
          border: 1px solid #20394b;
          border-radius: 10px;
          padding: 17px;
        }

        .risk-dashboard-method h3 {
          margin: 0 0 10px;
          font-size: 15px;
          color: #e2e8f0;
        }

        .risk-dashboard-method p {
          color: #94a3b8;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .risk-dashboard-footer {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-top: 24px;
          padding: 19px;
          background: #292416;
          border: 1px solid #59461c;
          border-radius: 12px;
          color: #fcd34d;
          font-size: 13px;
          line-height: 1.8;
        }

        .risk-dashboard-footer svg {
          flex-shrink: 0;
          margin-top: 4px;
        }

        @media (max-width: 1250px) {
          .risk-dashboard-cards {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .risk-dashboard-hero {
            padding: 17px;
          }

          .risk-dashboard-title {
            gap: 11px;
          }

          .risk-dashboard-title h1 {
            font-size: 21px;
          }

          .risk-dashboard-title-icon {
            width: 43px;
            height: 43px;
          }

          .risk-dashboard-cards {
            gap: 10px;
          }

          .risk-dashboard-card {
            padding: 13px;
          }

          .risk-dashboard-card-value {
            font-size: 18px;
          }

          .risk-dashboard-methodology {
            padding: 15px;
          }

          .risk-dashboard-method-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        @media (max-width: 360px) {
          .risk-dashboard-cards {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}),(0,v.jsxs)(`header`,{className:`risk-dashboard-hero`,children:[(0,v.jsxs)(`div`,{className:`risk-dashboard-title`,children:[(0,v.jsx)(`div`,{className:`risk-dashboard-title-icon`,children:(0,v.jsx)(g,{size:28})}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`h1`,{children:`Integrated Risk Maps`}),(0,v.jsx)(`div`,{className:`risk-dashboard-subtitle`,children:`ManiGuard AI - Multi-hazard research`})]})]}),(0,v.jsx)(`p`,{className:`risk-dashboard-description`,children:`Explore the geographic distribution of landslide and flood susceptibility across Manipur. Compare independent model outputs at a shared location while accounting for scientific limitations and flood model applicability.`})]}),(0,v.jsx)(`section`,{className:`risk-dashboard-cards`,"aria-label":`Research model overview`,children:S.map(({title:e,value:t,description:n,icon:r,color:i})=>(0,v.jsxs)(`article`,{className:`risk-dashboard-card`,children:[(0,v.jsxs)(`div`,{className:`risk-dashboard-card-top`,children:[(0,v.jsx)(`span`,{children:e}),(0,v.jsx)(r,{size:22,color:i})]}),(0,v.jsx)(`div`,{className:`risk-dashboard-card-value`,style:{color:i},children:t}),(0,v.jsx)(`div`,{className:`risk-dashboard-card-description`,children:n})]},e))}),(0,v.jsx)(b,{selectedLocation:e,onLocationSelect:n}),(0,v.jsx)(x,{selectedLocation:e,onLocationSelect:n}),(0,v.jsxs)(`section`,{className:`risk-dashboard-methodology`,children:[(0,v.jsxs)(`h2`,{children:[(0,v.jsx)(l,{size:23}),`Research methodology`]}),(0,v.jsxs)(`div`,{className:`risk-dashboard-method-grid`,children:[(0,v.jsxs)(`article`,{className:`risk-dashboard-method`,children:[(0,v.jsx)(`h3`,{children:`Landslide susceptibility`}),(0,v.jsx)(`p`,{children:`Random Forest V4-A uses seven environmental predictors, including terrain properties and historical rainfall variability. The map displays sampled susceptibility outputs and historical inventory records. Scores represent experimental relative susceptibility, not event probabilities.`})]}),(0,v.jsxs)(`article`,{className:`risk-dashboard-method`,children:[(0,v.jsx)(`h3`,{children:`Flood susceptibility`}),(0,v.jsx)(`p`,{children:`Random Forest V2 uses six terrain and hydrology predictors. The research model was trained using 1,784 balanced satellite observations across 27 historical events from 2002 to 2018. Non-detection does not establish verified flood absence.`})]}),(0,v.jsxs)(`article`,{className:`risk-dashboard-method`,children:[(0,v.jsx)(`h3`,{children:`Model applicability`}),(0,v.jsx)(`p`,{children:`Flood applicability describes environmental similarity and geographic support relative to historical training observations. It must accompany susceptibility results and is not validated predictive confidence.`})]}),(0,v.jsxs)(`article`,{className:`risk-dashboard-method`,children:[(0,v.jsx)(`h3`,{children:`Multi-hazard interpretation`}),(0,v.jsx)(`p`,{children:`Both models analyze the same selected geographic coordinates independently. Differences in training data, sampling and model construction prevent direct probability comparison. No combined disaster risk score is calculated.`})]})]})]}),(0,v.jsxs)(`footer`,{className:`risk-dashboard-footer`,children:[(0,v.jsx)(c,{size:22}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`strong`,{children:`Research and educational use only.`}),(0,v.jsx)(`br`,{}),`ManiGuard AI is an experimental susceptibility research system. These maps do not represent real-time disaster forecasts, calibrated event probabilities or official emergency warnings. Independent external validation has not been established. Low susceptibility does not establish safety. Follow official authorities for emergency guidance.`]})]})]})}export{C as default};