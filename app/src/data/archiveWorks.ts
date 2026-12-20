export type ArchivalSvgVariant =
  | 'draped-portrait'
  | 'lavender-silk'
  | 'umber-study'
  | 'slate-horizon';

export interface ArchiveWork {
  id: string;
  plateNumber: string;
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  edition: string;
  section: 'grid' | 'stack';
  imageSrc?: string;
  svgVariant?: ArchivalSvgVariant;
  alt: string;
  note: string;
  /** Crops outer deckled paper rim on scanned edge-to-edge stack prints */
  cropScale?: string;
  /** Optional subtle dark archival caption overlay for featured stack plates */
  overlayCaption?: string;
  essay?: string[];
}

export const guardians = [
  'https://github.com/user-attachments/assets/4bc7ef42-d61a-470c-a33c-3095ffd317db',
  'https://github.com/user-attachments/assets/c7049cee-73ce-4517-97bd-02868a4b838a',
  'https://github.com/user-attachments/assets/2ab8c176-96b4-4205-8881-eeef68dda900',
  'https://github.com/user-attachments/assets/8e908a02-eb70-48a3-a2b0-8bf0a8717d0c',
  'https://github.com/user-attachments/assets/2befb9f4-7eb7-40b5-a3fb-2f7abcbb0570',
  'https://github.com/user-attachments/assets/4fae13fb-8b9d-4e70-bae7-96497993ffd5',
  'https://github.com/user-attachments/assets/e1eadf1c-032f-457c-9741-4265053405c7',
  'https://github.com/user-attachments/assets/73f108e3-81b9-43eb-bcb4-fecad685dfbb',
  'https://github.com/user-attachments/assets/b214edde-95b9-45df-a856-cf0e4348263f',
  'https://github.com/user-attachments/assets/9dd06ff3-d23f-40f0-990d-90d327954dde',
  'https://github.com/user-attachments/assets/48fcb940-81c6-43b2-bb53-4c92bfbf78c6',
];

export const GRID_WORKS: ArchiveWork[] = guardians.map((url, index) => {
  const num = String(index + 1).padStart(2, '0');

  return {
    id: `guardian-${num}`,
    plateNumber: num,
    title: `Guardian ${num}`,
    year: '2025',
    medium: 'Charcoal, ink on paper',
    dimensions: '96 × 30 in (243.8 × 76.2 cm)',
    edition: 'Rachel Stroy',
    section: 'grid',
    imageSrc: url,
    svgVariant: index % 2 === 0 ? 'draped-portrait' : 'lavender-silk',
    alt: `Rachel Stroy ${num}`,
    note: `Guardian image ${num} from the rotating 3×3 index.`,
  };
});

const STACK_IMAGE_URLS = [
  'https://github.com/user-attachments/assets/998cfae0-7e33-4034-b021-9dbdd99a2803',
  'https://github.com/user-attachments/assets/40319234-1c30-42a8-95cf-a318a140d2c6',
  'https://github.com/user-attachments/assets/59d304fb-8cfe-4f59-b3c7-0e9f3f4fbd3d',
  'https://github.com/user-attachments/assets/57dcc9b7-e3e5-4377-9453-1b1749967ca2',
  'https://github.com/user-attachments/assets/e0068bcc-1a89-4947-92c5-0d3c65cfe3e8',
  'https://github.com/user-attachments/assets/4f4a70be-f4a1-4171-8163-e4d1356ccf53',
  'https://github.com/user-attachments/assets/f07d2399-06e8-4ea0-8583-878abbe5cba5',
  'https://github.com/user-attachments/assets/083c8ee3-eac9-4874-ac14-3bee29776486',
  'https://github.com/user-attachments/assets/b983f1e7-d1dc-4e70-8a87-6607e126d193',
  'https://github.com/user-attachments/assets/7913fe2c-32d0-4bec-a873-61a6ef807435',
  'https://github.com/user-attachments/assets/87f16164-bf29-448b-990e-851d0c3b0a17',
  'https://github.com/user-attachments/assets/ea073580-1f81-4013-8a44-b98144e4d799',
];

export const THIRTY_THOUSAND_ESSAY: string[] = [
  'Thirty Thousand Five Sixty Two is a series of 30 large scale charcoal and paper drawings inspired by a patchwork of poetry carefully stitched together on Meshell Ndegeocello\'s "Akel Dama."',
  'The words of poet Etheridge Knight serve as the point of departure for Story\'s excavation of belonging, connection, and relationship in the lived experience of incarceration. Story\'s black men—with their contorted limbs, super-saturated skin tones, and grotesquely chiseled features—confront our assumptions about the incarcerated, critique our erasure of their existence, and challenge us to restore their places in our family trees.',
  'The series grapples with the psychological impact of being identified as a number and the resulting erasure of identity. The work also delves into the social significance of kinship and the deterioration of family structures due to mass incarceration.',
  'Story references poetry, letter writing, and genealogy to establish the significance of narrative as artifact for the incarcerated. Her men demand that we see them, hear them, and speak back to them beyond the barriers of prison walls.',
  'Story undertook the series during the global COVID19 shelter in place mandate, during which time, her personal experience of acute isolation and loneliness, amplified the necessity for human community, connection, and communication.',
];

export const STACK_WORKS: ArchiveWork[] = STACK_IMAGE_URLS.map((url, index) => {
  const plateNum = String(GRID_WORKS.length + index + 1).padStart(2, '0');
  const displayNum = String(index + 1).padStart(2, '0');

  return {
    id: `stack-plate-${displayNum}`,
    plateNumber: plateNum,
    title: 'Thirty Thousand Five Sixty Two',
    year: '2020',
    medium: 'Charcoal, ink on paper',
    dimensions: '48 × 24 in. (121.9 × 61 cm)',
    edition: 'Rachel Stroy',
    section: 'stack',
    imageSrc: url,
    svgVariant: index % 2 === 0 ? 'umber-study' : 'slate-horizon',
    alt: `Thirty Thousand Five Sixty Two — Charcoal and ink on paper, 2020 (image ${displayNum})`,
    note: 'Charcoal and ink on paper, 2020.',
    overlayCaption: 'Thirty Thousand Five Sixty Two',
    essay: THIRTY_THOUSAND_ESSAY,
  };
});

export const GUARDIANS_STACK_URLS = [
  'https://github.com/user-attachments/assets/4bc7ef42-d61a-470c-a33c-3095ffd317db',
  'https://github.com/user-attachments/assets/c7049cee-73ce-4517-97bd-02868a4b838a',
  'https://github.com/user-attachments/assets/2ab8c176-96b4-4205-8881-eeef68dda900',
  'https://github.com/user-attachments/assets/8e908a02-eb70-48a3-a2b0-8bf0a8717d0c',
  'https://github.com/user-attachments/assets/2befb9f4-7eb7-40b5-a3fb-2f7abcbb0570',
];

export const GUARDIANS_STACK_WORKS: ArchiveWork[] = GUARDIANS_STACK_URLS.map((url, index) => {
  const plateNum = String(GRID_WORKS.length + STACK_WORKS.length + index + 1).padStart(2, '0');
  const displayNum = String(index + 1).padStart(2, '0');

  return {
    id: `guardians-stack-${displayNum}`,
    plateNumber: plateNum,
    title: 'Guardians',
    year: '2020',
    medium: 'Charcoal, ink on paper',
    dimensions: '96 × 30 in (243.8 × 76.2 cm)',
    edition: 'Rachel Stroy',
    section: 'stack',
    imageSrc: url,
    svgVariant: index % 2 === 0 ? 'umber-study' : 'slate-horizon',
    alt: `Guardians — Charcoal and ink on paper, 2020 (image ${displayNum})`,
    note: 'Charcoal and ink on paper, 2020.',
    overlayCaption: 'Guardians',
  };
});

export const ALL_WORKS: ArchiveWork[] = [
  ...GRID_WORKS,
  ...STACK_WORKS,
  ...GUARDIANS_STACK_WORKS,
];