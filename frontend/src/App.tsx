import BanAppeal from './pages/BanAppeal';
import { Toaster } from '@/components/ui/sonner';

export default function App() {
  return (
    <>
      <BanAppeal />
      <Toaster richColors position="top-center" />
    </>
  );
}
