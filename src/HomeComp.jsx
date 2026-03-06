import React, { useState, useRef, useCallback } from "react";
import { AgGridReact } from "ag-grid-react";
import Employee from "./Employee.json";

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0a0b0e;
    font-family: 'DM Mono', monospace;
    color: #e8e8e0;
    min-height: 100vh;
  }

  .emp-shell {
    min-height: 100vh;
    background:
      radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255,200,60,.08) 0%, transparent 70%),
      radial-gradient(ellipse 40% 30% at 90% 80%, rgba(255,100,60,.05) 0%, transparent 60%),
      #0a0b0e;
    padding: 40px 48px 60px;
  }

  .emp-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 32px;
    border-bottom: 1px solid rgba(255,200,60,.15);
    padding-bottom: 24px;
  }

  .emp-title-block { display: flex; flex-direction: column; gap: 4px; }

  .emp-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #ffc83c;
    opacity: 0.7;
  }

  .emp-title {
    font-family: 'Syne', sans-serif;
    font-size: 36px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: #f0efe8;
    line-height: 1;
  }

  .emp-title span { color: #ffc83c; }

  .emp-stats {
    display: flex;
    gap: 2px;
  }

  .emp-stat {
    background: rgba(255,255,255,.03);
    border: 1px solid rgba(255,255,255,.07);
    padding: 10px 20px;
    text-align: center;
    transition: background .2s;
  }

  .emp-stat:first-child { border-radius: 8px 0 0 8px; }
  .emp-stat:last-child  { border-radius: 0 8px 8px 0; }
  .emp-stat:hover { background: rgba(255,200,60,.06); }

  .emp-stat-val {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 700;
    color: #ffc83c;
    line-height: 1;
  }

  .emp-stat-label {
    font-size: 9px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #888;
    margin-top: 4px;
  }

  .emp-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
    gap: 12px;
  }

  .emp-search-wrap {
    position: relative;
    flex: 1;
    max-width: 340px;
  }

  .emp-search-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: #555;
    font-size: 14px;
    pointer-events: none;
  }

  .emp-search {
    width: 100%;
    background: rgba(255,255,255,.04);
    border: 1px solid rgba(255,255,255,.1);
    border-radius: 8px;
    padding: 10px 14px 10px 38px;
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    color: #e8e8e0;
    outline: none;
    transition: border-color .2s, background .2s;
  }

  .emp-search::placeholder { color: #444; }

  .emp-search:focus {
    border-color: rgba(255,200,60,.4);
    background: rgba(255,200,60,.03);
  }

  .emp-btn-group { display: flex; gap: 8px; }

  .emp-btn {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 9px 18px;
    border-radius: 6px;
    cursor: pointer;
    border: 1px solid transparent;
    transition: all .2s;
    white-space: nowrap;
  }

  .emp-btn-ghost {
    background: rgba(255,255,255,.04);
    border-color: rgba(255,255,255,.1);
    color: #aaa;
  }

  .emp-btn-ghost:hover {
    background: rgba(255,255,255,.07);
    color: #e8e8e0;
    border-color: rgba(255,255,255,.18);
  }

  .emp-btn-primary {
    background: #ffc83c;
    color: #0a0b0e;
    font-weight: 600;
  }

  .emp-btn-primary:hover {
    background: #ffd966;
    box-shadow: 0 0 20px rgba(255,200,60,.3);
  }

  .emp-grid-wrap {
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid rgba(255,255,255,.08);
    box-shadow:
      0 0 0 1px rgba(255,200,60,.05),
      0 32px 64px rgba(0,0,0,.5),
      0 8px 16px rgba(0,0,0,.3);
  }

  .emp-grid .ag-root-wrapper {
    background: #0e0f13 !important;
    border: none !important;
    font-family: 'DM Mono', monospace !important;
  }

  .emp-grid .ag-header {
    background: #13141a !important;
    border-bottom: 1px solid rgba(255,200,60,.15) !important;
    height: 48px !important;
    min-height: 48px !important;
  }

  .emp-grid .ag-header-cell {
    font-family: 'Syne', sans-serif !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    letter-spacing: 0.1em !important;
    text-transform: uppercase !important;
    color: #ffc83c !important;
    padding: 0 16px !important;
  }

  .emp-grid .ag-header-cell-resize::after {
    background: rgba(255,200,60,.2) !important;
  }

  .emp-grid .ag-row {
    background: transparent !important;
    border-bottom: 1px solid rgba(255,255,255,.04) !important;
    transition: background .15s !important;
  }

  .emp-grid .ag-row:hover {
    background: rgba(255,200,60,.04) !important;
  }

  .emp-grid .ag-row-selected {
    background: rgba(255,200,60,.08) !important;
  }

  .emp-grid .ag-row-selected:hover {
    background: rgba(255,200,60,.11) !important;
  }

  .emp-grid .ag-cell {
    font-family: 'DM Mono', monospace !important;
    font-size: 12.5px !important;
    padding: 0 16px !important;
    line-height: 44px !important;
    border: none !important;
  }

  .emp-grid .ag-row-odd .ag-cell { /* no stripe, handled by hov */ }

  .emp-grid .ag-checkbox-input-wrapper {
    accent-color: #ffc83c !important;
  }

  .emp-grid .ag-floating-filter-input,
  .emp-grid .ag-text-field-input {
    background: rgba(255,255,255,.04) !important;
    border: 1px solid rgba(255,255,255,.1) !important;
    border-radius: 4px !important;
    color: #e8e9e0 !important;
    font-family: 'DM Mono', monospace !important;
    font-size: 11px !important;
  }

  .emp-grid .ag-floating-filter-input:focus,
  .emp-grid .ag-text-field-input:focus {
    border-color: rgba(255,200,60,.4) !important;
    outline: none !important;
    box-shadow: 0 0 0 2px rgba(255,200,60,.08) !important;
  }

  .emp-grid .ag-floating-filter {
    background: #0e0f13 !important;
    border-bottom: 1px solid rgba(255,255,255,.04) !important;
  }

  .emp-grid .ag-paging-panel {
    background: #13141a !important;
    border-top: 1px solid rgba(255,200,60,.1) !important;
    color: #888 !important;
    font-family: 'DM Mono', monospace !important;
    font-size: 11px !important;
    padding: 0 20px !important;
    height: 48px !important;
  }

  .emp-grid .ag-paging-button {
    background: rgba(255,255,255,.05) !important;
    border: 1px solid rgba(255,255,255,.1) !important;
    border-radius: 4px !important;
    color: #aaa !important;
    transition: all .2s !important;
  }

  .emp-grid .ag-paging-button:hover:not(.ag-disabled) {
    background: rgba(255,200,60,.1) !important;
    border-color: rgba(255,200,60,.3) !important;
    color: #ffc83c !important;
  }

  .emp-grid .ag-paging-button.ag-disabled {
    opacity: 0.25 !important;
  }

  .emp-grid .ag-icon { color: #666 !important; }

  .emp-grid .ag-column-select-header,
  .emp-grid .ag-side-bar { background: #0e0f13 !important; }

  .bday-btn {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 5px 12px;
    background: transparent;
    border: 1px solid rgba(255,200,60,.3);
    border-radius: 4px;
    color: #ffc83c;
    cursor: pointer;
    transition: all .18s;
    margin: auto 0;
  }

  .bday-btn:hover {
    background: rgba(255,200,60,.12);
    border-color: #ffc83c;
    box-shadow: 0 0 12px rgba(255,200,60,.2);
  }

  .emp-toast {
    position: fixed;
    bottom: 32px;
    right: 32px;
    background: #1a1b22;
    border: 1px solid rgba(255,200,60,.3);
    border-radius: 10px;
    padding: 14px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    color: #e8e8e0;
    box-shadow: 0 16px 48px rgba(0,0,0,.5), 0 0 0 1px rgba(255,200,60,.1);
    animation: toastIn .3s cubic-bezier(.34,1.56,.64,1) forwards;
    z-index: 9999;
  }

  .emp-toast-icon {
    width: 28px; height: 28px;
    background: rgba(255,200,60,.15);
    border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
  }

  @keyframes toastIn {
    from { opacity: 0; transform: translateY(16px) scale(.95); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .emp-grid ::-webkit-scrollbar { width: 6px; height: 6px; }
  .emp-grid ::-webkit-scrollbar-track { background: transparent; }
  .emp-grid ::-webkit-scrollbar-thumb {
    background: rgba(255,200,60,.2);
    border-radius: 3px;
  }
  .emp-grid ::-webkit-scrollbar-thumb:hover { background: rgba(255,200,60,.35); }
`;

const BirthdayWish = ({ data, context }) => {
  //   console.log("Data & Context ===>", data, context);
  return (
    <button
      className="bday-btn"
      onClick={() => context.onBirthday(data.firstName)}
    >
      🎂 Wish
    </button>
  );
};

const RatingCell = ({ value }) => {
  const stars = Math.round(value);
  return (
    <span style={{ color: "#ffc83c", letterSpacing: "1px", fontSize: 13 }}>
      {"★".repeat(stars)}
      {"☆".repeat(5 - stars)}
      <span style={{ color: "#666", fontSize: 11, marginLeft: 6 }}>
        {value}
      </span>
    </span>
  );
};

const ActiveCell = ({ value }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontSize: 11,
      letterSpacing: "0.08em",
      color: value ? "#4ade80" : "#f87171",
    }}
  >
    <span
      style={{
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: value ? "#4ade80" : "#f87171",
        boxShadow: value ? "0 0 6px #4ade80" : "0 0 6px #f87171",
      }}
    />
    {value ? "Active" : "Inactive"}
  </span>
);

const HomeComp = () => {
  const gridRef = useRef(null);
  const [toast, setToast] = useState(null);
  const [quickFilter, setQuickFilter] = useState("");

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const onBirthday = useCallback(
    (name) => {
      showToast(`🎉 Birthday wish sent to ${name}!`);
    },
    [showToast],
  );

  const exportCSV = useCallback(() => {
    gridRef.current?.api.exportDataAsCsv();
    showToast("📥 CSV export started");
  }, [showToast]);

  const clearFilters = useCallback(() => {
    gridRef.current?.api.setFilterModel(null);
    setQuickFilter("");
    showToast("🧹 Filters cleared");
  }, [showToast]);

  const [rowData] = useState(Employee.employees);

  const [columnDefs] = useState([
    {
      field: "id",
      headerName: "ID",
      width: 70,
      checkboxSelection: true,
      headerCheckboxSelection: true,
      pinned: "left",
    },
    {
      field: "firstName",
      headerName: "First Name",
      filter: true,
      floatingFilter: true,
      editable: true,
      minWidth: 120,
    },
    {
      field: "lastName",
      headerName: "Last Name",
      filter: true,
      floatingFilter: true,
      editable: true,
      minWidth: 120,
    },
    {
      field: "email",
      headerName: "Email",
      filter: true,
      floatingFilter: true,
      minWidth: 200,
    },
    {
      field: "department",
      headerName: "Dept.",
      filter: true,
      floatingFilter: true,
      editable: true,
    },
    {
      field: "position",
      headerName: "Position",
      filter: true,
      floatingFilter: true,
      editable: true,
      minWidth: 160,
    },
    {
      field: "salary",
      headerName: "Salary",
      filter: true,
      floatingFilter: true,
      editable: true,
      valueFormatter: (p) => (p.value ? `₹${p.value.toLocaleString()}` : ""),
      cellStyle: { color: "#a3e635", fontWeight: 500 },
    },
    {
      field: "hireDate",
      headerName: "Hired",
      filter: true,
      floatingFilter: true,
      editable: true,
      width: 120,
    },
    {
      field: "age",
      headerName: "Age",
      filter: true,
      floatingFilter: true,
      width: 80,
    },
    {
      field: "location",
      headerName: "Location",
      filter: true,
      floatingFilter: true,
      editable: true,
    },
    {
      field: "performanceRating",
      headerName: "Rating",
      cellRenderer: RatingCell,
      width: 160,
    },
    {
      field: "projectsCompleted",
      headerName: "Projects",
      filter: true,
      floatingFilter: true,
      width: 100,
    },
    {
      field: "isActive",
      headerName: "Status",
      cellRenderer: ActiveCell,
      width: 110,
    },
    {
      field: "skills",
      headerName: "Skills",
      valueGetter: (p) => p.data.skills.join(" · "),
      filter: true,
      floatingFilter: true,
      minWidth: 200,
      cellStyle: { color: "#94a3b8", fontSize: 11 },
    },
    {
      field: "manager",
      headerName: "Manager",
      filter: true,
      floatingFilter: true,
      editable: true,
    },
    {
      field: "birthdayWish",
      headerName: "Action",
      cellRenderer: BirthdayWish,
      width: 110,
      pinned: "right",
      sortable: false,
    },
  ]);

  const defaultColDef = {
    resizable: true,
    sortable: true,
    minWidth: 90,
  };

  const activeCount = rowData.filter((r) => r.isActive).length;
  const avgRating = (
    rowData.reduce((s, r) => s + r.performanceRating, 0) / rowData?.length
  ).toFixed(1);
  const totalProjects = rowData.reduce((s, r) => s + r.projectsCompleted, 0);

  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      <div className="emp-shell">
        {/* Header */}
        <div className="emp-header">
          <div className="emp-title-block">
            <span className="emp-eyebrow">Human Resources · Dashboard</span>
            <h1 className="emp-title">
              Employee <span>Registry</span>
            </h1>
          </div>

          <div className="emp-stats">
            <div className="emp-stat">
              <div className="emp-stat-val">{rowData?.length}</div>
              <div className="emp-stat-label">Total</div>
            </div>
            <div className="emp-stat">
              <div className="emp-stat-val">{activeCount}</div>
              <div className="emp-stat-label">Active</div>
            </div>
            <div className="emp-stat">
              <div className="emp-stat-val">{avgRating}</div>
              <div className="emp-stat-label">Avg Rating</div>
            </div>
            <div className="emp-stat">
              <div className="emp-stat-val">{totalProjects}</div>
              <div className="emp-stat-label">Projects</div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="emp-toolbar">
          <div className="emp-search-wrap">
            <span className="emp-search-icon">⌕</span>
            <input
              className="emp-search"
              placeholder="Search all columns…"
              value={quickFilter}
              onChange={(e) => setQuickFilter(e.target.value)}
            />
          </div>

          <div className="emp-btn-group">
            <button className="emp-btn emp-btn-ghost" onClick={clearFilters}>
              Clear Filters
            </button>
            <button className="emp-btn emp-btn-primary" onClick={exportCSV}>
              ↓ Export CSV
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="emp-grid-wrap">
          <div
            className="ag-theme-alpine-dark emp-grid"
            style={{ height: 500 }}
          >
            <AgGridReact
              ref={gridRef}
              rowData={rowData}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              rowSelection="multiple"
              pagination
              paginationPageSize={8}
              paginationPageSizeSelector={[8, 15, 25, 50]}
              quickFilterText={quickFilter}
              animateRows
              context={{ onBirthday }}
              rowHeight={44}
              headerHeight={48}
            />
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="emp-toast">
          <div className="emp-toast-icon">✦</div>
          {toast}
        </div>
      )}
    </>
  );
};

export default HomeComp;
