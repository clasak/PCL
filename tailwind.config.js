/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // PCL Brand Colors
        'pcl-blue': {
          50: '#e6eef5',
          100: '#ccdcea',
          200: '#99b9d6',
          300: '#6696c1',
          400: '#3373ad',
          500: '#003366', // Primary PCL Deep Blue
          600: '#002952',
          700: '#001f3d',
          800: '#001429',
          900: '#000a14',
        },
        'pcl-yellow': {
          50: '#fffef0',
          100: '#fffce0',
          200: '#fff9c2',
          300: '#fff5a3',
          400: '#fff285',
          500: '#FFCC00', // Primary PCL Yellow
          600: '#cca300',
          700: '#997a00',
          800: '#665200',
          900: '#332900',
        },
        'pcl-gray': {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        // Status Colors
        'status-green': '#10B981',
        'status-amber': '#F59E0B',
        'status-red': '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'elevated': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      },
      backgroundImage: {
        'solar-gradient': 'linear-gradient(135deg, #003366 0%, #004d99 100%)',
        'panel-pattern': 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,51,102,0.03) 2px, rgba(0,51,102,0.03) 4px)',
      },
    },
  },
  plugins: [],
}
