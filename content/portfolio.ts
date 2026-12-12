// Edit this file to update the portfolio.
export const profile = {
  email: 'a65mathu@uwaterloo.ca',
  github: 'https://github.com/armaanmxt',
  linkedin: 'https://www.linkedin.com/in/armaan-mathur/',
  resume: '/resume.pdf',
};
// Chrome Web Store dashboard, checked Nov 30, 2026. Values are rounded
// aggregates over the last-five-years view, covering all five publication dates.
export const extensionStats = [
  { value: '5', label: 'Published extensions' },
  { value: '~6.9K', label: 'Installs' },
  { value: '~413K', label: 'Store impressions' },
  { value: '~6K', label: 'Listing page views' },
] as const;
export const experience = [
  {
    id: 'ciena', logo: '/logos/ciena.png', company: 'Ciena',
    href: 'https://www.ciena.com/', period: 'Winter 2027', role: 'ASIC Engineering Intern',
    summary: 'Incoming Winter 2027 · 4-month co-op', details: [],
  },
  {
    id: 'stealth', logo: '/logos/stealth-linkedin.png', company: 'Stealth Startup',
    href: '', period: 'Nov 2026 – Present', role: 'Engineer',
    summary: 'FPGA-powered inference at the edge for scientific instruments.', details: [],
  },
  {
    id: 'uwasic', logo: '/logos/uwasic.png', company: 'UWASIC',
    href: 'https://www.linkedin.com/company/uwasic/',
    period: 'Apr 2026 – Present', role: 'RTL Design & Verification Member',
    summary: 'Camera ASIC · ISP research · RTL verification',
    details: [
      {
        label: 'Camera ASIC — current',
        href: 'https://docs.uwasic.com/doc/camera-asic-LbW5cGO1Vz',
        linkLabel: 'Docs',
        text: 'Contributing to image signal processing (ISP) architecture research, exploring Bayer demosaicing, streaming pixel pipelines, and line-buffer requirements with attention to throughput and on-chip memory constraints.',
      },
      {
        label: 'TinyTracer ray tracer',
        href: 'https://github.com/UW-ASIC/TinyTracer/pull/42',
        text: 'Developed self-checking cocotb verification for a fixed-point multiplier, covering signed arithmetic, rounding, saturation, and two numeric formats. Validated 10,480 directed and randomized test cases against the RTL using Verilator.',
      },
      {
        label: '10 Gb/s Ethernet',
        href: 'https://github.com/UW-ASIC/10G-Ethernet-Parser/blob/main/RTL/PCS/encoder.sv',
        text: 'Developed synthesizable SystemVerilog RTL for a 64b/66b PCS encoder, implementing 14 data and control block formats. Built self-checking testbenches for directed, boundary, and malformed-input cases, and debugged block interfaces through simulation and waveform analysis.',
      },
      {
        label: 'SPI peripheral — onboarding',
        href: 'https://github.com/armaanmxt/UW-ASIC',
        text: 'Designed synthesizable SystemVerilog RTL for an SPI Mode 0 peripheral with 16-bit commands, register decoding, and control of 16 digital outputs and 16 PWM channels. Built self-checking cocotb tests for register writes, invalid commands, reset, and duty-cycle boundaries.',
      },
    ],
  },
  {
    id: 'opg', logo: '/logos/opg-green.png', company: 'Ontario Power Generation',
    href: 'https://www.opg.com/',
    period: 'May 2026 – Aug 2026', role: 'Design Engineering Intern',
    summary: 'Pickering refurbishment · Design reviews · Engineering change control',
    details: [
      'Reviewed and redlined electrical schematics and mechanical drawings for components associated with pressure tubes, fuel bundles, and steam generators for the Pickering refurbishment.',
      'Developed and closed a Temporary Modification through OPG’s Engineering Change Control process, preparing installation and restoration documentation and coordinating reviews and approvals.',
      'Conducted field walkdowns to check equipment against drawings, documented discrepancies, and helped resolve them.',
    ],
  },
];
export const projects = [
  {
    category: 'Computer architecture', title: 'L1 cache controller', status: 'In progress',
    summary: 'A direct-mapped L1 cache in SystemVerilog. Currently bringing the design to a Basys 3 FPGA.',
    details: [
      'Implemented 1 KB of storage across 64 lines, with 128-bit blocks and 32-bit addresses.',
      'Used tag comparisons and valid bits for hit/miss detection, with an FSM that pauses CPU requests and refills a line on a miss.',
      'Working on the Artix-7 version in Vivado, mapping cache storage to block RAM and reviewing resource use.',
    ],
    meta: 'SystemVerilog · Computer architecture',
    group: 'Hardware',
    visual: 'cache',
    href: 'https://github.com/armaanmxt/L1-Cache-Controller-',
  },
  {
    category: 'Digital design', title: 'Parameterized synchronous FIFO', status: '',
    group: 'Hardware', visual: 'fifo',
    href: 'https://github.com/armaanmxt/parameterized-synchronous-fifo',
    summary: 'A configurable SystemVerilog FIFO, with queue-based verification for data ordering and boundary behavior.',
    meta: 'SystemVerilog · Python · cocotb · Icarus Verilog',
    details: [
      'Designed configurable data width and depth, circular read/write pointers, and full, empty, almost-full, and almost-empty flags.',
      'Defined simultaneous read/write, overflow, and underflow behavior to preserve ordering through pointer wraparound and back-to-back transfers.',
      'Checked data and status flags against a Python reference queue using directed tests, randomized traffic, and SystemVerilog assertions.',
    ],
  },
  {
    category: 'Software', title: 'Chrome extensions', status: '',
    group: 'Software',
    summary: 'Five published browser tools built around small, everyday problems: organising files, finding information, and reducing repetitive work.',
    meta: 'JavaScript · Chrome APIs · Product development', visual: 'extensions',
    href: '',
    details: [
      'Built and published five extensions, taking them from an initial idea through interface design, implementation, store submission, and updates.',
      'Worked with browser APIs, local storage, and external services, balancing useful features with simple interfaces.',
      'The suite includes an extension awarded Chrome Web Store Featured placement.',
    ],
  },
  {
    category: 'AI hardware', title: 'INT8 systolic array', status: '',
    summary: 'An 8 × 8 array of processing elements for the matrix multiplication at the heart of inference.',
    meta: 'SystemVerilog · Python · cocotb', group: 'Hardware', visual: 'systolic', href: '',
    details: [
      'Built a parameterized output-stationary array with 64 processing elements, signed 8-bit operands, and 32-bit accumulation.',
      'Pipelined operands east and south through the grid, with skew delays, enable-based stalls, and a separate result-drain path.',
      'Created Python reference models and self-checking cocotb tests for signed values, reset, stalls, and consecutive operations.',
      'This is the compute datapath of an inference accelerator; the current work is RTL and simulation.',
    ],
  },
  {
    category: 'Hardware interfaces', title: 'SPI-controlled PWM peripheral', status: '',
    summary: 'An SPI Mode 0 peripheral with memory-mapped control of 16 digital outputs and 16 PWM channels.',
    meta: 'SystemVerilog · cocotb · SPI / PWM',
    group: 'Hardware',
    visual: 'spi',
    href: 'https://github.com/armaanmxt/UW-ASIC',
    details: [
      'Designed an SPI Mode 0 interface with 16-bit commands and five control registers.',
      'Implemented 16 digital outputs, per-channel PWM enables, and 8-bit duty-cycle control.',
      'Used cocotb tests for register writes, invalid commands, reset, and duty-cycle boundaries.',
    ],
  },
  {
    category: 'Robotics', title: 'Vision-guided robotic arm', status: '',
    group: 'Robotics',
    summary: 'A farming-oriented robotic arm prototype connecting object detection, camera calibration, and embedded servo control.',
    meta: 'Python · YOLOv8 · OpenCV · ESP32', visual: 'robotics',
    href: 'https://github.com/armaanmxt/A.U.R.A.-Farm',
    details: [
      'Vision: YOLOv8 identifies objects in the camera feed; OpenCV also supports colour-based detection. Bounding boxes and centroids locate the target.',
      'Geometry: camera-to-table calibration maps pixels into physical coordinates. An inverse-kinematics module calculates joint angles and bounded servo commands.',
      'Control: serial commands connect Python to an ESP32 driving three MG996R servos for the base, shoulder, and elbow. The current pickup routine uses a predefined motion sequence.',
      'Interface: a React dashboard explores task prioritisation using simulated weather, soil, and plant-health data. The project brings perception, planning, and physical control into one prototype.',
    ],
  },
  {
    category: 'Verification & tooling', title: 'Python RTL regression tool', status: '',
    summary: 'JSON-configured RTL simulations with automated compilation and consolidated pass/fail reports.',
    meta: 'Python · Icarus Verilog',
    group: 'Software',
    visual: 'regression',
    href: 'https://github.com/armaanmxt/python-rtl-regression-tool',
  },
  {
    category: 'Modeling', title: 'MEMS actuator modeling', status: '',
    group: 'Modeling', visual: 'mems', href: '',
    summary: 'MATLAB simulations of a MEMS cantilever actuator and other dynamic systems.',
    meta: 'MATLAB · Numerical methods · Coursework',
    details: [
      'Modeled actuator motion through mass, damping, stiffness, and an oscillating force, expressing displacement and velocity as a first-order system.',
      'Applied adaptive Dormand–Prince integration with error estimation, rejected steps, and variable step sizes; plotted the displacement response over time.',
      'Used the same framework for RLC circuits, coupled differential equations, predator–prey dynamics, and the Lorenz system.',
    ],
  },
] as const;
