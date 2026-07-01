// interface CameraComponent {
//   cameraId: string;
//   onCameraScanned: React.Dispatch<React.SetStateAction<string>>; //(value: string) => void;
//   onCameraScanning: React.Dispatch<React.SetStateAction<boolean>>; // (status: boolean) => void;
//   onCameraError: React.Dispatch<React.SetStateAction<string>>; // (message: string) => void;
//   onCameraErrorStatus: React.Dispatch<React.SetStateAction<boolean>>; // (status: boolean) => void;
// }

interface CameraDevice {
  id: string;
  label: string;
}

interface CameraComponent {
  cameraId: string | null;
  scanCameraState: CameraState;
  setScanCameraState: React.Dispatch<React.SetStateAction<CameraState>>;
}

interface CameraState {
  scannedResult: string | null;
  isScanning: boolean;
  errorStatus: boolean;
  errorMessage: string | null;
}

type ISODateTimeString = `${number}-${number}-${number}T${number}:${number}:${number}.${number}Z`;
type Datetime = `${number}-${number}-${number} ${number}:${number}:${number}`;

interface ResultDetailProduct {
  id                : number;
  image             : string | null;
  nama              : string;
  material          : string;
  color             : string;
  price             : string | number;
  size              : string;
  expireDate        : string;
  agClientBrand_id  : number;
  distributedOn     : string;
  linkshop          : string;
  created_at        : ISODateTimeString;
  updated_at        : ISODateTimeString;
  deleted_at        : ISODateTimeString | null;
  image2            : string | null;
  image3            : string | null;
  [key: string]     : unknown;
}

interface ResultClientProduct {
  id              : number;
  name            : string;
  address         : string;
  phone           : string;
  personInCharge  : string;
  email           : string | null;
  web             : string | null;
  clientType_id   : number;
  memberUntil     : Datetime;
  created_at      : ISODateTimeString;
  updated_at      : ISODateTimeString;
  type            : {
    id          : number; 
    name        : string; 
    created_at  : ISODateTimeString; 
    updated_at  : ISODateTimeString;
  };
  [key: string]   : unknown;
}

interface ResultBrandProduct {
  id                      : number;
  Name                    : string;
  addressOfficeOrStore    : string;
  lat                     : string | null;
  lon                     : string | null;
  csPhone                 : string | null;
  csEmail                 : string | null;
  web                     : string | null;
  twitter                 : string | null;
  instagram               : string | null;
  facebook                : string | null;
  whatsapp                : string | null;
  line                    : string | null;
  sort_                   : string | null;
  created_at              : ISODateTimeString;
  updated_at              : ISODateTimeString;
  image                   : string | null;
  client                  : ResultClientProduct;
  [key: string]           : unknown;
}

// Struktur data inner (yang ada di dalam 'data' saat success)
interface ResultDetail {
  article     : string | null;
  brand       : ResultBrandProduct;
  brand_name  : string;
  client      : ResultClientProduct; // Diperbaiki: sebelumnya ResultClientDetail (tidak terdefinisi)
  client_name : string;
  code        : string;
  extensn     : string | null;
  id          : number;
  pathImg     : string | null;
  pin         : number | boolean;
  product     : ResultDetailProduct; // Diperbaiki: sebelumnya ResultProduct (tidak terdefinisi)
  status      : string | boolean | null;
  [key: string] : unknown;
}

interface ApiResponse<T = unknown> {
  status  : 'success' | 'error';
  title   : string;
  message : string;
  data    : T | null; // Diubah dari 'result' menjadi 'data' sesuai refactor PHP
  [key: string] : unknown;
}