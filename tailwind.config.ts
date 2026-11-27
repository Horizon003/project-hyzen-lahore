import type { Config } from 'tailwindcss'
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink:'#14243A', navy:'#183B67', canvas:'#F5F7FB', emerald:'#0F9F72', amber:'#D9822B', danger:'#D95F59' }, boxShadow:{soft:'0 12px 36px rgba(20,36,58,.07)'} } }, plugins:[] }
export default config
