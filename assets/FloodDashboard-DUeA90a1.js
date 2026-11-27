import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{n as r,t as i}from"./FloodLocationAnalysis-BDsZPpJr.js";var a=e(t(),1),o=n(),s=[{label:`Historical observations`,value:`1,784`,detail:`892 detections and 892 comparison samples`},{label:`Historical events`,value:`27`,detail:`2002-2018`},{label:`Scientific resolution`,value:`90 m`,detail:`Aligned environmental raster grid`},{label:`Model`,value:`RF V2`,detail:`Random Forest, six environmental predictors`}];function c(){let[e,t]=(0,a.useState)(null);function n(e){!Number.isFinite(e?.latitude)||!Number.isFinite(e?.longitude)||e.latitude<-90||e.latitude>90||e.longitude<-180||e.longitude>180||t({latitude:e.latitude,longitude:e.longitude})}return(0,o.jsxs)(`div`,{className:`flood-dashboard`,children:[(0,o.jsx)(`style`,{children:`
        .flood-dashboard {
          width: 100%;
          min-width: 0;
          color: #e2e8f0;
        }

        .flood-dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 24px;
        }

        .flood-dashboard-header h1 {
          font-size: clamp(24px, 3vw, 34px);
          margin: 8px 0 12px;
          color: #f1f5f9;
        }

        .flood-dashboard-eyebrow {
          color: #29d8f0;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
        }

        .flood-dashboard-description {
          color: #94a3b8;
          line-height: 1.7;
          font-size: 14px;
          max-width: 850px;
        }

        .flood-dashboard-status {
          color: #67e8f9;
          background: rgba(8, 145, 178, 0.1);
          border: 1px solid #155e75;
          border-radius: 8px;
          padding: 10px 14px;
          font-size: 12px;
        }

        .flood-dashboard-stats {
          display: grid;
          grid-template-columns:
            repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 20px;
        }

        .flood-dashboard-stat {
          background: #111e2e;
          border: 1px solid #2a4056;
          border-radius: 12px;
          padding: 18px;
          min-width: 0;
        }

        .flood-dashboard-stat-label {
          color: #94a3b8;
          font-size: 12px;
        }

        .flood-dashboard-stat-value {
          color: #e2e8f0;
          font-size: 28px;
          font-weight: 700;
          margin: 10px 0;
        }

        .flood-dashboard-stat-detail {
          color: #94a3b8;
          font-size: 11px;
          line-height: 1.6;
        }

        .flood-dashboard-notice {
          background: rgba(120, 53, 15, 0.15);
          border: 1px solid #92400e;
          color: #fde68a;
          padding: 16px;
          border-radius: 10px;
          font-size: 13px;
          line-height: 1.7;
          margin-bottom: 20px;
        }

        .flood-dashboard-selection {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          padding: 16px;
          margin-top: 18px;
          border: 1px solid #334155;
          border-radius: 10px;
          background: #111e2e;
        }

        .flood-dashboard-clear {
          background: #11283b;
          color: #e2f7ff;
          border: 1px solid #2a465b;
          border-radius: 8px;
          padding: 10px 14px;
          cursor: pointer;
        }

        .flood-dashboard-clear:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .flood-dashboard-footer {
          margin-top: 24px;
          padding: 16px 0;
          border-top: 1px solid #334155;
          color: #94a3b8;
          font-size: 12px;
          line-height: 1.7;
        }

        @media (max-width: 1100px) {
          .flood-dashboard-stats {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 550px) {
          .flood-dashboard-stats {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}),(0,o.jsxs)(`header`,{className:`flood-dashboard-header`,children:[(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`div`,{className:`flood-dashboard-eyebrow`,children:`MANIGUARD AI | FLOOD RESEARCH`}),(0,o.jsx)(`h1`,{children:`Flood Susceptibility Dashboard`}),(0,o.jsx)(`p`,{className:`flood-dashboard-description`,children:`Explore historical flood susceptibility and environmental model applicability across Manipur using scientific raster mapping and machine learning.`})]}),(0,o.jsx)(`span`,{className:`flood-dashboard-status`,children:`Research visualization`})]}),(0,o.jsx)(`div`,{className:`flood-dashboard-stats`,children:s.map(e=>(0,o.jsxs)(`div`,{className:`flood-dashboard-stat`,children:[(0,o.jsx)(`div`,{className:`flood-dashboard-stat-label`,children:e.label}),(0,o.jsx)(`div`,{className:`flood-dashboard-stat-value`,children:e.value}),(0,o.jsx)(`div`,{className:`flood-dashboard-stat-detail`,children:e.detail})]},e.label))}),(0,o.jsxs)(`div`,{className:`flood-dashboard-notice`,children:[(0,o.jsx)(`strong`,{children:`Research use only.`}),` `,`This system provides static relative flood susceptibility, not a real-time flood forecast or official warning. Approximately 91.13% of the mapped study area is classified as environmental extrapolation or extreme environmental novelty. Always interpret susceptibility together with applicability. Low susceptibility does not establish safety.`]}),(0,o.jsx)(r,{selectedLocation:e,onSelect:n}),(0,o.jsxs)(`div`,{className:`flood-dashboard-selection`,children:[(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`strong`,{children:`Selected location`}),(0,o.jsx)(`p`,{className:`muted`,style:{marginBottom:0},children:e?`${e.latitude.toFixed(6)}, ${e.longitude.toFixed(6)}`:`Click either scientific map to select a location.`})]}),(0,o.jsx)(`button`,{type:`button`,className:`flood-dashboard-clear`,disabled:!e,onClick:()=>t(null),children:`Clear selection`})]}),(0,o.jsx)(i,{selectedLocation:e}),(0,o.jsxs)(`footer`,{className:`flood-dashboard-footer`,children:[`ManiGuard AI - Flood RF V2 Research System`,(0,o.jsx)(`br`,{}),`Historical satellite observations: 2002-2018. Scientific mapping version 2.0. Web visualization version 2.1.`,(0,o.jsx)(`br`,{}),`Independent external validation is unavailable. Satellite non-detection does not establish verified flood absence.`]})]})}export{c as default};