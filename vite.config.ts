import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
// import fs from 'fs'
// import basicSsl from "@vitejs/plugin-basic-ssl"
// import mkcert from "vite-plugin-mkcert"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
    
    // mkcert({
    //   hosts: ["0.0.0.0", "localhost", "127.0.0.2", "::1"],
    //   savePath: path.join(__dirname, "./cert"),
    //   certFileName: path.join(__dirname, "./cert/rootCA.pem"),
    //   keyFileName: path.join(__dirname, "./cert/rootCA-key.pem"),
      
    // })
    // basicSsl({
    //   name: "_cert",
    //   ttlDays: 30,
    //   domains: [""],
    //   certDir: path.resolve(__dirname, "./cert")
    // }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, './src'),
    }
  },
  server: {
    allowedHosts: ['.ngrok-free.app'], 
    // hmr: {
    //   // Forces HMR connection over secure ngrok tunnel
    //   clientPort: 443,
    // },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: true,
        manualChunks(id) {
          // if (id.includes('node_modules')) {
          //   return 'vendor';
          // }
          // console.log(id);
          
          
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) {
            return 'vendor/@react';
          }
          
          // 2. Jika kamu pakai library UI besar (contoh: Lucide Icons, Radix, atau Framer Motion)
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor/@lucide-icons';
          }
          
          // 3. Jika pakai library utilitas/parser besar (contoh: Axios, Zod, PDF parser, dll)
          if (id.includes('node_modules/axios') || id.includes('node_modules/zod')) {
            return 'vendor/@axios';
          }
          
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor/@framer-motion';
          }
          
          if (id.includes('node_modules/html5-qrcode')) {
            return 'vendor/@html5-qrcode';
          }
          
          if (id.includes('node_modules/motion')) {
            return 'vendor/@motion';
          }
          
        }
      }
    }
  }
  // server: {
  //   host: "0.0.0.0",
  //   https: {
  //     // key: fs.readFileSync(path.resolve(__dirname, './ssl/d_key.pem')),
  //     // cert: fs.readFileSync(path.resolve(__dirname, './ssl/d_cert.pem')),
  //     key: fs.readFileSync(path.resolve(__dirname, './mkcert-key.pem')),
  //     cert: fs.readFileSync(path.resolve(__dirname, './mkcert.pem')),
  //   },
  //   open: true
  // }
})
