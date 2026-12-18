const $ = (id) => document.getElementById(id),
  icons = {
    cup: "M6 3h12v6a6 6 0 0 1-12 0zM6 5H2v2q0 5 5 5M18 5h4v2q0 5-5 5M12 15v5M7 21h10",
    study: "M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1z M12 6v15",
    clock: "M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 9v5l3 1M9 1h6",
    hist: "M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l4 2",
    pen: "M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4",
    flag: "M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0",
    bulb: "M9 18c0-4-5-5-4-10a7 7 0 0 1 14 0c1 5-4 6-4 10zM10 22h4",
    calc: "M5 2h14v20H5zM8 6h8M9 11h.1M12 11h.1M15 11h.1M9 15h.1M12 15h.1M15 15h.1M9 18h.1M12 18h.1M15 18h.1",
    chart: "M3 3v18h18M8 16v-5M13 16V5M18 16V9",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    check: "M4 12l5 5L20 6",
    close: "M5 5l14 14M5 19 19 5",
    repeat: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
  };
const I = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  icons[k] +
  '"/></svg>';
