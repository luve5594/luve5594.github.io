/** Based on the JSON Resume work item, with a local `commitment` extension. */
export interface Position {
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  /**
   * Marks an open-ended role that ran alongside the primary career. Omitted
   * means full-time; `sortPositions` uses this to keep an enduring side role
   * from outranking every later full-time position.
   */
  commitment?: 'part-time';
  summary?: string;
  highlights?: string[];
}

const work: Position[] = [
  {
    name: 'Lockheed Martin',
    position: 'Electrical Engineering Intern',
    url: 'https://www.lockheedmartin.com/en-us/capabilities/space/national-security-space.html',
    startDate: '2026-06-01',
    summary: `Designed and integrated electrical hardware for a PXIe-based test system, developing a high-current power switching and measurement circuit from component selection and schematic design through thermal analysis, harnessing, and system integration.`,
  },
  {
    name: 'Laboratory for Atmospheric and Space Physics',
    position: 'Electrical Engineering Intern',
    url: 'https://lasp.colorado.edu',
    startDate: '2025-03-01',
    summary: `Collaborated with engineers and researchers on CubeSat missions including DYNAGLO, SUNCET, and COSMO. Designed and assembled flight hardware such as PCBs, harnesses, and solar panels, while producing documentation to support both system-level and component-level engineering.`,
  },
];

export default work;
