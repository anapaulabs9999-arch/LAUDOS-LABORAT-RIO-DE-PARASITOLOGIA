export type ClinicalSuspicion = 
  | 'verminose' 
  | 'giardiase' 
  | 'fasciolose' 
  | 'sarnas' 
  | 'infestações por ectoparasitos' 
  | 'hemoparasitoses';

export type SampleType = 
  | 'fezes' 
  | 'sangue' 
  | 'raspado de pele' 
  | 'pelos'
  | 'parasito';

export const TECHNIQUES = [
  'CFS',
  'FAUST',
  'FLUKEFINDER',
  'OPG',
  'SEDIMENTAÇÃO SIMPLES',
  'MICROSCOPIA DIRETA',
  'OUTRA'
] as const;

export type Technique = typeof TECHNIQUES[number];

export interface ExamResult {
  id: string;
  examNumber: string;
  animalRG: string;
  animalIdentification: string;
  species: string;
  result: string;
}

export interface ReportData {
  owner: string;
  requester: string;
  clinicalSuspicion: ClinicalSuspicion;
  collectionDate: string;
  sampleType: SampleType;
  executor: string;
  techniques: Technique[];
  otherTechnique?: string;
  results: ExamResult[];
}
