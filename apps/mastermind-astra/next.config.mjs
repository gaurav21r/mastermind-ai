/** @type {import('next').NextConfig} */
import path from 'path';
import {fileURLToPath} from 'url';

// Get the directory name of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
    reactStrictMode: true,
    typescript: {
        ignoreBuildErrors: true,
    },
    output: 'export',
    trailingSlash: true,
    productionBrowserSourceMaps: true,
    eslint: {
        ignoreDuringBuilds: true,
    },
    pageExtensions: ['page.tsx', 'page.ts', 'page.jsx', 'page.js'],
    webpack: (config) => {
        // Ensure that the linked package resolves React from the app's node_modules folder
        config.resolve.alias = {
            ...config.resolve.alias,
            react: path.resolve(__dirname, 'node_modules', 'react'),
            'react-dom': path.resolve(__dirname, 'node_modules', 'react-dom'),
            firebase: path.resolve(__dirname, 'node_modules', 'firebase'),
        };

        // Needed for SVG Icon imports and changing color via CSS
        // https://mui.com/material-ui/icons/#svgicon
        // config.module.rules.push({
        //     test: /\.svg$/i,
        //     issuer: /\.[jt]sx?$/,
        //     use: ['@svgr/webpack'],
        // });
        
        // Optionally disable symlink resolution if necessary:
        // config.resolve.symlinks = false;
        return config;
    },
};

export default nextConfig;
