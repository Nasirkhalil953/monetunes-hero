import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './routes';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import './styles/index.css';

export const createRoot = ViteReactSSG({ routes });
