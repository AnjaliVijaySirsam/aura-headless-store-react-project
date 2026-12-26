import { loadPublishedSchema } from '../context/BuilderContext';
import { SiteHeader } from '../components/common/SiteHeader';
import { SiteFooter } from '../components/common/SiteFooter';
import { SectionRenderer } from '../components/sections/SectionRenderer';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

export default function StorefrontPage() {
  const schema = loadPublishedSchema();

  return (
    <div className="min-h-screen bg-slate-100">
      <SiteHeader />
      <main>
        {schema.sections.filter((s) => s.visible).map((section) => (
          <ErrorBoundary key={section.id} moduleName={`Section: ${section.type}`}>
            <SectionRenderer section={section} enableUrlSync />
          </ErrorBoundary>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
}
