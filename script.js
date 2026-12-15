// Engineering Portfolio Interactive Controller
const PROJECTS = {
  naca4412: {
    title: "NACA 4412 Airfoil CFD Turbulence & Stall Transient Study",
    meta: "Simcenter STAR-CCM+ &bull; xFoil &bull; ParaView &bull; Python",
    summary:
      "Investigated boundary-layer transition, adverse pressure gradient separation, and post-stall hysteresis on a cambered NACA 4412 airfoil across low-to-moderate Reynolds numbers. Validated steady and unsteady RANS predictions against experimental wind-tunnel polars and WebXFOIL benchmarks.",
    highlights: [
      "Constructed structured O/C-grid boundary-layer meshes resolving y+ < 1 across suction and pressure surfaces.",
      "Compared k-omega SST with Gamma-ReTheta transition modeling against fully turbulent closures near alpha_stall.",
      "Automated Cp distribution extraction, Cl/Cd polar sweeps, and wake velocity deficit profiles in Python and ParaView."
    ],
    specs: [
      { label: "Airfoil Section", value: "NACA 4412 (4% camber at 40% chord, 12% thickness)" },
      { label: "Primary Solvers", value: "Simcenter STAR-CCM+ (4-MPI), xFoil" },
      { label: "Regime", value: "Pre-stall linear regime through deep stall transient" },
      { label: "Asset Hook", value: "assets/naca4412_cp_polar.png (optional)" }
    ]
  },
  angelowl: {
    title: "Siemens Project Angel Owl — Reconnaissance UAV Aerodynamics",
    meta: "RPI Undergraduate Research &bull; Advisor: Prof. Onkar Sahni",
    summary:
      "Conducting aerodynamic performance and structural load analyses for the Siemens Project Angel Owl unmanned aerial vehicle. Integrates 2D section characterization, 3D full-wing panel/CFD modeling, and propulsion nacelle lofting.",
    highlights: [
      "Executed 2D airfoil and 3D wing load sweeps in Simcenter STAR-CCM+ and Flight Stream to map spanwise lift and bending moments.",
      "Designed a preliminary Williams FJ44-4 turbofan engine nacelle in Siemens NX using digitized reference contours and Python spline scripts.",
      "Post-processed surface pressure contours and vortex structures in ParaView for structural sizing handoff."
    ],
    specs: [
      { label: "Platform", value: "Project Angel Owl Reconnaissance UAV" },
      { label: "Propulsion Study", value: "Williams FJ44-4 Turbofan Nacelle Integration" },
      { label: "Toolchain", value: "STAR-CCM+, Flight Stream, Siemens NX, ParaView" },
      { label: "Asset Hook", value: "assets/angel_owl_nacelle.png (optional)" }
    ]
  },
  nautilus: {
    title: "Nautilus-Nemo — Neptune Atmospheric Entry Probe Architecture",
    meta: "Spaceflight Mechanics &bull; Power &amp; Instrumentation Study",
    summary:
      "Conceptual mission and power-subsystem engineering study for a deep-atmosphere entry probe targeting Neptune, evaluating entry trajectories, primary battery chemistries, and radioisotope power sources.",
    highlights: [
      "Evaluated Pu-238, Sr-90, and Am-241 radioisotope thermoelectric/heating architectures alongside high-specific-energy primary cells.",
      "Sized thermal and electrical power budgets for descent science instrumentation under high-g entry and cryogenic outer-planet conditions.",
      "Propagated interplanetary transfer and entry corridor constraints in Python and Ansys STK."
    ],
    specs: [
      { label: "Target Body", value: "Neptune Atmospheric Entry Corridor" },
      { label: "Power Trades", value: "Pu-238 / Am-241 RPS + Primary Lithium Chemistries" },
      { label: "Analysis Tools", value: "Python (NumPy/Matplotlib), Ansys STK" },
      { label: "Asset Hook", value: "assets/nautilus_nemo_profile.png (optional)" }
    ]
  },
  sf90: {
    title: "2019 Ferrari SF90 Aerodynamics & Carbon-Composite DRS Wing",
    meta: "Aerospace Structures &amp; Materials &bull; Fall 2025",
    summary:
      "Combined external CFD flow evaluation of the 2019 Ferrari SF90 Formula 1 geometry with structural beam-torsion modeling and physical fabrication of a composite Drag Reduction System (DRS) rear wing assembly.",
    highlights: [
      "Modeled external downforce and wake structures using OpenVSP, Siemens NX, and Autodesk CFD.",
      "Developed a custom Python thin-walled beam shear and torsion toolkit to size spar placement and skin layup.",
      "Manufactured a physical NGX-150 foam core and carbon-fiber composite DRS wing assembly."
    ],
    specs: [
      { label: "Materials", value: "Carbon Fiber Prepreg / Wet Layup &amp; NGX-150 Core" },
      { label: "Structural Code", value: "Custom Python Shear Flow &amp; Torsional Rigidity Solver" },
      { label: "CAD / CFD", value: "Siemens NX, OpenVSP, Autodesk CFD" },
      { label: "Asset Hook", value: "assets/sf90_drs_wing.png (optional)" }
    ]
  }
};

function renderProject(key) {
  const project = PROJECTS[key];
  const viewer = document.getElementById("project-viewer");
  if (!project || !viewer) return;

  const highlightsHtml = project.highlights
    .map((item) => `<li>${item}</li>`)
    .join("");

  const specsHtml = project.specs
    .map((spec) => `<li><b>${spec.label}:</b> ${spec.value}</li>`)
    .join("");

  viewer.innerHTML = `
    <div class="project-header">
      <div class="project-title">${project.title}</div>
      <div class="project-meta">${project.meta}</div>
    </div>
    <div class="project-grid">
      <div>
        <p>${project.summary}</p>
        <ul>${highlightsHtml}</ul>
      </div>
      <div class="project-specs">
        <h4>Technical Parameters</h4>
        <ul>${specsHtml}</ul>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize default project tab
  renderProject("naca4412");

  // Tab click handlers
  const tabs = document.querySelectorAll(".wiki-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderProject(tab.dataset.project);
    });
  });

  // Collapsible Table of Contents
  const tocToggle = document.getElementById("toc-toggle");
  const tocList = document.getElementById("toc-list");
  if (tocToggle && tocList) {
    tocToggle.addEventListener("click", (e) => {
      e.preventDefault();
      const isHidden = tocList.style.display === "none";
      tocList.style.display = isHidden ? "block" : "none";
      tocToggle.textContent = isHidden ? "hide" : "show";
    });
  }
});
