import { useEffect, useMemo, useState } from 'react';
import site from './data/site.json';
import products from './data/products.json';
import SEO from './components/SEO.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Playground from './components/Playground.jsx';
import LiveDrops from './components/LiveDrops.jsx';
import Editorial from './components/Editorial.jsx';
import BrandStory from './components/BrandStory.jsx';
import Footer from './components/Footer.jsx';
import useLenis from './hooks/useLenis.js';

const themes = site.themes;

export default function App() {
  useLenis();

  const [selectedId, setSelectedId] = useState(products[0].id);
  const [colorIdx, setColorIdx] = useState(() => Object.fromEntries(products.map((p) => [p.id, 0])));
  const [previewTheme, setPreviewTheme] = useState(null);
  const [bag, setBag] = useState([]);

  const selected = products.find((p) => p.id === selectedId) ?? products[0];
  const activeColour = selected.colors[colorIdx[selected.id]];
  const themeKey = previewTheme ?? activeColour.theme;
  const theme = themes[themeKey];

  // Push the active theme into CSS variables; transitions in index.css animate the change.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--c-bg', theme.bg);
    root.style.setProperty('--c-fg', theme.fg);
    root.style.setProperty('--c-accent', theme.accent);
    root.style.setProperty('--c-deco1', theme.deco1);
    root.style.setProperty('--c-deco2', theme.deco2);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.bg);
  }, [theme]);

  const handleColour = (product, index) => setColorIdx((prev) => ({ ...prev, [product.id]: index }));

  const handleAdd = (product, colour) =>
    setBag((items) => [
      ...items,
      { key: `${product.id}-${Date.now()}`, name: product.name, colour: themes[colour.theme].name },
    ]);

  const removeFromBag = (key) => setBag((items) => items.filter((i) => i.key !== key));

  // Structured data built from the same JSON the UI renders.
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: site.brand.name,
          url: site.brand.url,
          email: site.brand.email,
          contactPoint: { '@type': 'ContactPoint', email: site.brand.email, contactType: 'customer service' },
        },
        { '@type': 'WebSite', name: site.brand.name, url: site.brand.url },
        ...products.map((p) => ({
          '@type': 'Product',
          name: p.name,
          description: p.description,
          image: p.image ?? undefined,
          category: p.category,
          brand: { '@type': 'Brand', name: site.brand.name },
          color: p.colors.map((c) => themes[c.theme].name),
          offers: {
            '@type': 'Offer',
            price: p.price,
            priceCurrency: site.brand.currency,
            availability: 'https://schema.org/InStock',
            url: `${site.brand.url}#playground`,
          },
        })),
      ],
    }),
    []
  );

  return (
    <>
      <SEO
        title={site.seo.title}
        description={site.seo.description}
        keywords={site.seo.keywords}
        url={site.brand.url}
        image={site.seo.ogImage}
        jsonLd={jsonLd}
      />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>

      <Navbar brandName={site.brand.name} links={site.nav} bag={bag} onRemove={removeFromBag} />

      <main id="main">
        <Hero data={site.hero} rack={site.rack} products={products} themes={themes} onAdd={handleAdd} />
        <Playground
          data={site.playground}
          products={products}
          themes={themes}
          selectedId={selected.id}
          onSelect={setSelectedId}
          colorIdx={colorIdx}
          onColour={handleColour}
          onPreview={setPreviewTheme}
          onAdd={handleAdd}
        />
        <LiveDrops data={site.drops} />
        <Editorial
          data={site.editorial}
          productsById={Object.fromEntries(products.map((p) => [p.id, p]))}
          theme={theme}
        />
        <BrandStory data={site.brandStory} />
      </main>

      <Footer data={site.footer} brandName={site.brand.name} links={site.nav} />
    </>
  );
}
