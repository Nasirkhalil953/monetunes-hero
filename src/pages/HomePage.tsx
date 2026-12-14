import { Hero } from '../components/Hero/Hero';
import { Seo } from '../seo/Seo';

export default function HomePage() {
  return (
    <>
      <Seo route="home" />
      <Hero />
    </>
  );
}
