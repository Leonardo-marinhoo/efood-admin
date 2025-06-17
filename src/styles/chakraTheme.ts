import { createSystem, defineConfig, defaultBaseConfig } from '@chakra-ui/react'

export const theme = defineConfig({
  theme: {
    tokens: {
      colors: {
        primary: { value: '#EA1D2C' },
        primaryDark: { value: '#C41824' },
        primaryLight: { value: '#FF4D5A' },
        background: { value: '#F8F9FA' },
        surface: { value: '#FFFFFF' },
        text: { value: '#1A1A1A' },
        textSecondary: { value: '#666666' },
        textLight: { value: '#999999' },
        border: { value: '#E5E5E5' },
        error: { value: '#DC3545' },
        success: { value: '#28A745' },
        warning: { value: '#FFC107' },
      },
      sizes: {
        xs: { value: '4px' },
        sm: { value: '8px' },
        md: { value: '16px' },
        lg: { value: '24px' },
        xl: { value: '32px' },
      },
      radii: {
        sm: { value: '4px' },
        md: { value: '8px' },
        lg: { value: '12px' },
        xl: { value: '16px' },
      },
      shadows: {
        sm: { value: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)' },
        md: { value: '0 3px 6px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.12)' },
        lg: { value: '0 10px 20px rgba(0,0,0,0.15), 0 3px 6px rgba(0,0,0,0.10)' },
      },
      fonts: {
        fontFamily: { value: "'Inter', sans-serif" },
        fontSize: {
          xs: { value: '0.75rem' },
          sm: { value: '0.875rem' },
          md: { value: '1rem' },
          lg: { value: '1.125rem' },
          xl: { value: '1.25rem' },
          '2xl': { value: '1.5rem' },
          '3xl': { value: '1.875rem' },
          '4xl': { value: '2.25rem' },
        },
        fontWeight: {
          normal: { value: 400 },
          medium: { value: 500 },
          semibold: { value: 600 },
          bold: { value: 700 },
        },
      },
      breakpoints: {
        sm: { value: '640px' },
        md: { value: '768px' },
        lg: { value: '1024px' },
        xl: { value: '1280px' },
        '2xl': { value: '1536px' },
      },
      animations: {
        default: { value: '0.2s ease' },
        fast: { value: '0.1s ease' },
        slow: { value: '0.3s ease' },
      },
    },
  },
})

export const system = createSystem(defaultBaseConfig, theme)
