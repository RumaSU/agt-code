// @ts-nocheck
import { useRouteError, isRouteErrorResponse, useNavigate, useLocation } from 'react-router';

function el(
  statusCode: number,
  title: string,
  message: string,
  navigateBack?: string 
  // children?: React.ReactNode
) {
  const navigate = useNavigate();
  // navigate.length
  
  // let navigateEl = "";
  // if (navigateBack) {
  //   navigateEl = (
  //     <button 
  //       onClick={() => navigate}
  //       className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
  //     >
  //       Back
  //     </button>
  //   );
  // }
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
        <h1 className="text-6xl font-extrabold text-red-500 mb-4">{statusCode}</h1>
        
        <h2 className="text-xl font-bold text-gray-800 mb-2">{title}</h2>
        <p className="text-gray-600 mb-6">{message}</p>
        
        <div className="flex gap-4 justify-center">
          
          <button 
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/')} // Kembali ke beranda
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ErrorPage() {
  const error = useRouteError();
  const location = useLocation();
  
  let statusCode = 500;
  let title = "Internal Server Error";
  let message = "";
  
  if (! isRouteErrorResponse(error)) {
    return;
  }
  
  
  if (error instanceof Error) {
    message = error.message;
    return el(statusCode, title, message);
  }
  
  statusCode = error.status;
  switch(statusCode) {
    case 404: 
      title = "Page Not Found";
      message = "";
      break;
    
    case 403: 
      title = "Forbidden";
      message = "";
      break;
    
    case 401: 
      title = "Unauthorized";
      message = "";
      break;
    
    case 400: 
      title = "Bad Request";
      message = "";
      break;
    
    default:
      message = error.statusText || message;
  }
  
  return el(statusCode, title, message);
}


// import { useRouteError, isRouteErrorResponse, useNavigate } from 'react-router-dom';

// export default function ErrorPage() {
//   const error = useRouteError(); // <-- Mengambil detail error yang terjadi
//   const navigate = useNavigate();

//   // Tentukan pesan dan judul default
//   let statusCode = 500;
//   let title = "Terjadi Kesalahan Sistem";
//   let message = "Maaf, terjadi kesalahan internal pada server kami. Silakan coba beberapa saat lagi.";

//   // Cek apakah error ini datang dari respon routing (seperti 404 atau 403)
//   if (isRouteErrorResponse(error)) {
//     statusCode = error.status;
    
//     switch (error.status) {
//       case 404:
//         title = "Halaman Tidak Ditemukan (404)";
//         message = "Waduh, halaman yang kamu cari tidak ada atau sudah dipindahkan.";
//         break;
//       case 401:
//         title = "Sesi Berakhir (401)";
//         message = "Sesi kamu telah habis. Silakan login kembali untuk mengakses halaman ini.";
//         break;
//       case 403:
//         title = "Akses Ditolak (403)";
//         message = "Kamu tidak memiliki izin untuk melihat halaman ini.";
//         break;
//       default:
//         message = error.statusText || message;
//     }
//   } else if (error instanceof Error) {
//     // Ini menangani jika ada error bug kodingan biasa (runtime error)
//     message = error.message;
//   }

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
//         {/* Ikon atau Kode Angka Besar */}
//         <h1 className="text-6xl font-extrabold text-red-500 mb-4">{statusCode}</h1>
        
//         <h2 className="text-xl font-bold text-gray-800 mb-2">{title}</h2>
//         <p className="text-gray-600 mb-6">{message}</p>
        
//         <div className="flex gap-4 justify-center">
//           <button 
//             onClick={() => navigate(-1)} // Kembali ke halaman sebelumnya
//             className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
//           >
//             Kembali
//           </button>
//           <button 
//             onClick={() => navigate('/')} // Kembali ke beranda
//             className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
//           >
//             Ke Beranda
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }