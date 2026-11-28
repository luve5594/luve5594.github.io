/**
 * The register of things I have built.
 *
 * Two groups, both kept deliberately:
 *
 * - `shipped` — selected production work Michael built, led, or contributed
 *   to, and can be pointed at.
 * - `archive` — student-era experiments. A register that deletes its own
 *   history is a brochure, so these stay, stepped down rather than removed.
 *
 * Shipped entries cite either a role in `src/data/resume/work.ts` or the
 * source repository for a personal project. Résumé-backed dates and numeric
 * claims are cross-checked; repository evidence is reviewed when adding or
 * updating an entry. Archive entries are maintained here directly. Public
 * destinations still need live-link review.
 */
type ProjectStatus = 'in-progress' | 'shipped' | 'archive';

export interface Project {
  title: string;
  /** Role, venue, or one-line positioning. Rendered as a mono label. */
  subtitle?: string;
  /**
   * Screenshot, where one exists. Optional: the card and the register row are
   * both designed to read on type and rules alone, so a new entry does not
   * need art invented for it.
   */
  image?: string;
  /**
   * ISO date Michael's work on the project started, or a one-off shipped.
   * This is project activity, not necessarily a public launch date.
   */
  date: string;
  link?: string;
  /** ISO date project activity ended. Omitted on one-offs and live work. */
  endDate?: string;
  /**
   * The project is still active. This is deliberately independent of the
   * historical role named by `subtitle`: a project can continue after an
   * acquisition or employment transition. Drives the amber `Present` reading
   * and is mutually exclusive with `endDate`.
   */
  ongoing?: boolean;
  desc: string;
  /** Technologies named by the résumé or source repository. */
  tech?: string[];
  status: ProjectStatus;
}

/**
 * Hand-ordered, most recent activity first within each group. Live work leads,
 * then sorts by its own start date; finished work sorts by its end (or one-off)
 * date. `projects.test.ts` pins the complete comparator, including ties.
 */
const data: Project[] = [
  {
  title: 'Senior Design – Low-EMI Enclosures',
  subtitle: 'Project Manager',
  date: '2026-08-01',
  ongoing: true,
  desc: 'Leading the design and experimental characterization of low-EMI enclosures. Developing 3D-printed prototypes with conductive coatings, investigating cavity resonances, apertures, and seams, and performing VNA-based shielding effectiveness measurements to compare enclosure materials and configurations.',
  status: 'in-progress',
},
{
  title: 'RISC-V Pipelined Processor',
  subtitle: 'Computer Architecture Developer',
  date: '2026-01-01',
  ongoing: false,
  desc: 'Designed and implemented a five-stage pipelined RISC-V processor in SystemVerilog. Developed modular datapath and control logic, instruction decoding, ALU operations, memory access, branch handling, pipeline forwarding, and hazard management. Verified processor functionality through simulation and waveform analysis.',
  status: 'shipped',
},
{
  title: 'Amenity Finder Web Application',
  subtitle: 'Full Stack Software Developer',
  date: '2026-01-01',
  ongoing: false,
  desc: 'Developed a community-driven amenity mapping platform using Node.js, Express.js, PostgreSQL, and the Google Maps API. Implemented secure authentication, interactive maps, user-generated locations and reviews, and AI-powered review summaries. Deployed using Docker, Supabase, and Render.',
  status: 'shipped',
},
{
  title: 'Embedded Blackjack Game System',
  subtitle: 'Lead Software Developer',
  date: '2025-08-01',
  ongoing: false,
  desc: 'Developed a fully playable Blackjack game in C on an STM32 microcontroller featuring real-time LCD graphics, interactive button controls, randomized card generation, and balance tracking. Implemented a modular game engine, event-driven state transitions, betting mechanics, and interrupt-based cheat-code detection.',
  status: 'shipped',
},
{
  title: 'Embedded MIDI Synthesizer',
  subtitle: 'Embedded Systems Developer',
  date: '2025-08-01',
  ongoing: false,
  desc: 'Developed an embedded MIDI synthesizer in RISC-V assembly capable of playing musical notes and melodies using sampled instrument waveforms. Implemented envelope processing, frequency scaling, semitone lookup tables, and real-time audio manipulation through low-level hardware interfaces and memory-mapped I/O.',
  status: 'shipped',
},
{
  title: 'Z3 Puzzle and Steiner Tree Solver',
  subtitle: 'Constraint Solver Developer',
  date: '2025-01-01',
  ongoing: false,
  desc: 'Developed SMT-based solvers in Python using the Z3 theorem prover to solve Hitori puzzles and rectilinear Steiner tree optimization problems. Implemented Boolean constraint encoding, graph connectivity, spanning tree generation, and optimization objectives, along with visualization and verification tools.',
  status: 'shipped',
},
{
  title: 'Bluetooth Closed-Loop Speed Control Robot',
  subtitle: 'Lead Electrical Engineer',
  date: '2025-01-01',
  ongoing: false,
  desc: 'Designed and built a Bluetooth-controlled mobile robot with closed-loop motor speed regulation. Characterized DC motor parameters, developed SPICE simulations, designed a custom 3.8 A BJT H-bridge and analog encoder conditioning circuit, and implemented an op-amp-based integral compensator. Integrated PWM control and Bluetooth communication using an Arduino Nano Every.',
  status: 'shipped',
},
{
  title: 'File System Simulator',
  subtitle: 'Lead Software Developer',
  date: '2024-08-01',
  ongoing: false,
  desc: 'Developed a Linux-style file system simulator in C using inode-based data structures to model files, directories, and hierarchical paths. Implemented Unix-inspired shell commands including pwd, ls, cd, and cat, along with recursive directory navigation, metadata management, and command parsing.',
  status: 'shipped',
},
{
  title: 'RF & IR Robot',
  subtitle: 'Lead Electrical Engineer',
  date: '2024-08-01',
  ongoing: false,
  desc: 'Designed and integrated a mobile robot supporting both radio-frequency and infrared wireless control. Developed custom PCB schematics and layouts, programmed Arduino-based control logic, and validated individual hardware modules before completing system-level integration.',
  status: 'shipped',
},
{
  title: 'Physical Braille Reader Device',
  subtitle: 'Electrical Design Engineer & Presentation Designer',
  date: '2023-08-01',
  ongoing: false,
  desc: 'Developed an assistive device that detects physical Braille characters and translates them into spoken English. Integrated mechanical switches, a rotary encoder, Arduino-based sensing, and a custom 3D-printed enclosure. Refined the prototype through iterative hardware testing, manufacturing, and design reviews.',
  status: 'shipped',
},
];

export default data;

/** The register: production work, most recent first. */
export const shipped = data.filter((project) => project.status === 'shipped');

/** Student-era history, most recent first. */
export const archive = data.filter((project) => project.status === 'archive');
