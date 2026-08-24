import { Routes, Route, Link, Navigate, useParams } from 'react-router-dom';
import { Layout, CTA, WHATSAPP } from './components/Layout';
import PageHero from './components/PageHero';

const images = {
  hero: '/images/hero-collars.jpg',
  collar: '/images/product-collars.jpg',
  cuff: '/images/product-cuffs.jpg',
  stripe: '/images/stripe-collars.jpg',
  knit: '/images/knit-detail.jpg',
  cuffSleeve: '/images/cuff-on-sleeve.jpg',
  whiteCollar: '/images/white-collar.jpg',
  colour: '/images/colour-range.jpg',
};

function Eyebrow({ children, light = false }) {
  return <p className={`eyebrow${light ? ' light' : ''}`}>{children}</p>;
}

function Reasons({ items, dark = false }) {
  return (
    <div className="reasons">
      {items.map(([title, copy], index) => (
        <article key={title}>
          <b style={dark ? { color: '#d8ff48' } : undefined}>0{index + 1}</b>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>
      ))}
    </div>
  );
}

function CtaBand({
  title = 'Need collars or cuffs?<br><em>Let’s make them to spec.</em>',
  text = 'Start a conversation',
  label = 'Get a quote',
}) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <Eyebrow light>{text}</Eyebrow>
        <h2 dangerouslySetInnerHTML={{ __html: title }} />
        <Link className="round-link" to="/contact#enquiry">{label} <span>↗</span></Link>
      </div>
    </section>
  );
}

function Checklist({ items }) {
  return <ul className="check-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

const reasons = [
  ['Consistent quality', 'Rib, colour and finish that stay dependable from sample collars and cuffs through to bulk.'],
  ['Custom specifications', 'Width, length, GSM, yarn, stripe and tipping matched to your collar or cuff brief.'],
  ['Bulk-ready supply', 'Repeatable knitted trim production for garment makers who need volume without variation.'],
  ['Direct support', 'Straightforward guidance on collar and cuff development, sampling and delivery.'],
];

function Home() {
  const categories = [
    ['Knitted Collars', '01 / Core range', '/products#collars', images.collar, true],
    ['Knitted Cuffs', '02 / Core range', '/products#cuffs', images.cuff],
    ['Custom collars & cuffs', '03 / Made to spec', '/custom-manufacturing', images.colour],
  ];

  return (
    <Layout home>
      <section className="hero">
        <div
          className="hero-media"
          style={{
            backgroundImage: `linear-gradient(90deg,#10243b 0%,transparent 38%),linear-gradient(0deg,rgba(5,15,25,.25),rgba(5,15,25,.25)),url('${images.hero}')`,
          }}
        />
        <div className="hero-content">
          <Eyebrow light>Specialist knitted trims</Eyebrow>
          <h1>Collars and cuffs,<br />made to <em>perform.</em></h1>
          <p className="hero-copy">
            Swaraj Enterprises manufactures premium knitted collars and knitted cuffs for garment brands, exporters and factories that care about the finish of every piece.
          </p>
          <div className="actions">
            <CTA to="/products" label="Explore collars & cuffs" />
            <CTA to="/contact#enquiry" label="Enquire now" extraClass="ghost" />
          </div>
        </div>
        <div className="hero-stamp">
          <b>01</b>
          <span>COLLARS<br />&amp; CUFFS</span>
        </div>
        <div className="hero-scroll">SCROLL TO DISCOVER <span>↓</span></div>
      </section>

      <section className="intro wrap">
        <div>
          <Eyebrow>Swaraj Enterprises</Eyebrow>
          <h2>Focused on the trims that finish a <em>garment.</em></h2>
        </div>
        <div className="intro-copy">
          <p>
            We manufacture only knitted collars and knitted cuffs. From refined polo collars to resilient sleeve cuffs, every order is handled with a practical B2B mindset: accurate specification, consistent knitting and delivery you can count on.
          </p>
          <Link className="text-link" to="/about">Meet our manufacturing approach <span>→</span></Link>
        </div>
      </section>

      <section className="category-section">
        <div className="wrap section-head">
          <div>
            <Eyebrow>What we make</Eyebrow>
            <h2>Our collar and cuff <em>range.</em></h2>
          </div>
          <Link className="text-link" to="/products">View full catalogue <span>→</span></Link>
        </div>
        <div className="categories wrap">
          {categories.map(([title, tag, href, image, wide]) => (
            <Link key={title} className={`category-card${wide ? ' wide' : ''}`} to={href}>
              <img src={image} alt={title} />
              <div>
                <span>{tag}</span>
                <h3>
                  {title.split(' ')[0]}
                  <br />
                  {title.split(' ').slice(1).join(' ')}
                </h3>
                <i>→</i>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="manufacture">
        <div className="wrap manufacture-grid">
          <div className="process-photo">
            <img src={images.knit} alt="Knitted rib used for collars and cuffs" />
            <span>FROM SAMPLE<br />TO BULK TRIMS</span>
          </div>
          <div>
            <Eyebrow light>The Swaraj standard</Eyebrow>
            <h2>A collar or cuff should feel like part of the <em>garment.</em></h2>
            <p>
              Technical knitting, yarn control and a sharp eye for rib, recovery and colour. That is how we help every collar and cuff sit cleanly on your polo, sweatshirt or knitwear.
            </p>
            <div className="stats">
              <div>
                <strong>08+</strong>
                <span>Years of<br />trim knitting</span>
              </div>
              <div>
                <strong>B2B</strong>
                <span>Collars &amp;<br />cuffs only</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Made to<br />specification</span>
              </div>
            </div>
            <CTA to="/custom-manufacturing" label="Custom collars & cuffs" extraClass="pale" />
          </div>
        </div>
      </section>

      <section className="why wrap">
        <Eyebrow>Why Swaraj</Eyebrow>
        <div className="why-heading">
          <h2>A specialist partner for knitted <em>collars and cuffs.</em></h2>
          <p>We keep the supply of trims straightforward, so you can focus on the garment, the buyer and the next order.</p>
        </div>
        <Reasons items={reasons} />
      </section>
      <CtaBand />
    </Layout>
  );
}

function About() {
  return (
    <Layout>
      <PageHero
        crumb="ABOUT US"
        eyebrow="Our story"
        title="Collar and cuff manufacturing, built on <em>trust.</em>"
        intro="Swaraj Enterprises is a Mumbai-based manufacturer of knitted collars and knitted cuffs for garment brands, wholesalers and factories."
      />
      <section className="split wrap">
        <img src={images.whiteCollar} alt="Knitted polo collar close-up" />
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2>A practical partner for serious <em>trim buyers.</em></h2>
          <p>
            We manufacture only knitted collars and knitted cuffs. Our work is defined by a simple belief: the collar and the cuff deserve the same precision as the finished garment.
          </p>
          <p>
            Whether you need a dependable repeat supply of polo collars or a new cuff development, our team helps turn your requirement into production that feels considered and consistent.
          </p>
          <Checklist
            items={[
              'Knitted collars and knitted cuffs only',
              'Flexible custom development of trims',
              'Quality-first knitting and finishing',
              'Clear, professional B2B service',
            ]}
          />
        </div>
      </section>
      <section className="manufacture">
        <div className="wrap manufacture-grid">
          <div>
            <Eyebrow light>Our promise</Eyebrow>
            <h2>Made with control. Delivered with <em>confidence.</em></h2>
            <p>
              We work closely with each collar and cuff brief, bringing the right yarn, rib, colour and recovery together for your intended garment.
            </p>
            <CTA to="/contact#enquiry" label="Talk to our team" extraClass="pale" />
          </div>
          <div className="process-photo">
            <img src={images.cuffSleeve} alt="Knitted rib cuff on a sleeve" />
            <span>CONSISTENCY IN<br />EVERY COLLAR &amp; CUFF</span>
          </div>
        </div>
      </section>
      <section className="why wrap">
        <Eyebrow>What matters to us</Eyebrow>
        <div className="why-heading">
          <h2>Quality isn’t a final check. It’s part of every <em>decision.</em></h2>
          <p>From trim development through to bulk collar and cuff supply, we aim to make doing business easier.</p>
        </div>
        <Reasons items={reasons} />
      </section>
    </Layout>
  );
}

const productList = [
  {
    slug: 'ribbed-polo-collars',
    name: 'Ribbed polo collars',
    tag: '01 / Knitted collars',
    description: 'Clean-finish knitted collars for polos, uniforms and branded knitwear. Available in custom rib, stripe and colour combinations.',
    image: images.collar,
    featured: true,
    section: 'collars',
  },
  {
    slug: 'ribbed-sleeve-cuffs',
    name: 'Ribbed sleeve cuffs',
    tag: '02 / Knitted cuffs',
    description: 'Comfortable, resilient knitted cuffs for sweatshirts, polos and knitwear, developed for stretch, recovery and a clean finish.',
    image: images.cuff,
    featured: false,
    section: 'cuffs',
  },
  {
    slug: 'striped-contrast-collars',
    name: 'Striped contrast collars',
    tag: '03 / Knitted collars',
    description: 'Distinctive contrast stripes and tipping on knitted collars for a refined branded look.',
    image: images.stripe,
    featured: false,
    section: 'collars',
  },
  {
    slug: 'heavy-knit-cuffs',
    name: 'Heavy knit cuffs',
    tag: '04 / Knitted cuffs',
    description: 'Denser rib cuffs for outerwear and heavier knit programs, with controlled width and stretch.',
    image: images.cuffSleeve,
    featured: false,
    section: 'cuffs',
  },
  {
    slug: 'custom-collars-cuffs',
    name: 'Custom collars & cuffs',
    tag: '05 / Made to spec',
    description: 'Share material, GSM, size, pattern and quantity. We develop collars and cuffs around your brief.',
    image: images.colour,
    featured: false,
    section: 'custom',
    href: '/custom-manufacturing',
  },
];

const productDetails = {
  'ribbed-polo-collars': {
    label: 'Knitted collars / SE-01',
    name: 'Ribbed polo collars',
    intro: 'Clean, durable knitted collars designed for polos, uniforms and branded apparel. Developed to your preferred look, hand-feel and neckline fit.',
    image: images.collar,
    specs: [
      ['Material', 'Polyester, cotton blend or as specified'],
      ['Size options', 'Custom width, length and neckline fit'],
      ['Colours', 'Solid, contrast, stripe or Pantone-matched'],
      ['Pattern', 'Rib, flat knit, jacquard and tipping options'],
      ['Applications', 'Polos, uniforms, workwear and knitwear'],
      ['Customisation', 'Fully made to your technical requirement'],
    ],
  },
  'ribbed-sleeve-cuffs': {
    label: 'Knitted cuffs / SE-02',
    name: 'Ribbed sleeve cuffs',
    intro: 'Stretch-ready knitted cuffs with a clean finish for sweatshirts, polos and knitwear. Built for recovery, comfort and a consistent circumference.',
    image: images.cuff,
    specs: [
      ['Material', 'Polyester, cotton blend or as specified'],
      ['Size options', 'Custom width, length and stretch'],
      ['Colours', 'Solid, contrast, stripe or Pantone-matched'],
      ['Pattern', '1x1, 2x2 rib and custom constructions'],
      ['Applications', 'Sweatshirts, polos and knitwear'],
      ['Customisation', 'Fully made to your technical requirement'],
    ],
  },
  'striped-contrast-collars': {
    label: 'Knitted collars / SE-03',
    name: 'Striped contrast collars',
    intro: 'Knitted collars with contrast stripes and tipping, developed for brands that want a distinctive neckline without compromising rib quality.',
    image: images.stripe,
    specs: [
      ['Material', 'Polyester, cotton blend or as specified'],
      ['Size options', 'Custom width, length and neckline fit'],
      ['Colours', 'Multi-colour stripe and tipping combinations'],
      ['Pattern', 'Tipping, engineered stripe and contrast ribs'],
      ['Applications', 'Fashion polos, sportswear and uniforms'],
      ['Customisation', 'Fully made to your technical requirement'],
    ],
  },
  'heavy-knit-cuffs': {
    label: 'Knitted cuffs / SE-04',
    name: 'Heavy knit cuffs',
    intro: 'Denser knitted cuffs for heavier garments, with controlled stretch so the cuff holds its shape through wear and wash.',
    image: images.cuffSleeve,
    specs: [
      ['Material', 'Heavier blends and yarns as specified'],
      ['Size options', 'Custom width, length and recovery'],
      ['Colours', 'Solid, contrast or Pantone-matched'],
      ['Pattern', 'Heavier rib constructions'],
      ['Applications', 'Outerwear, heavy sweatshirts and knitwear'],
      ['Customisation', 'Fully made to your technical requirement'],
    ],
  },
};

function Products() {
  return (
    <Layout>
      <PageHero
        crumb="PRODUCTS"
        eyebrow="Collar & cuff catalogue"
        title="Knitted collars and cuffs, made to <em>specification.</em>"
        intro="Explore our range. Every collar and cuff can be made around your preferred specification, colour, material and application."
      />
      <section className="products wrap">
        <div className="catalogue-grid">
          {productList.map((product) => (
            <article
              key={product.slug}
              className={`product-card${product.featured ? ' featured' : ''}`}
              id={product.section}
            >
              <img src={product.image} alt={product.name} />
              <span className="tag">{product.tag}</span>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <Link className="text-link" to={product.href || `/products/${product.slug}`}>
                {product.href ? 'Discuss custom trims' : 'View specifications'} <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Let’s knit to your <em>brief.</em>" text="Need a specific collar or cuff?" label="Enquire now" />
    </Layout>
  );
}

function ProductDetail() {
  const { slug } = useParams();
  const product = productDetails[slug];
  if (!product) return <Navigate to="/products" replace />;

  const whatsapp = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello Swaraj Enterprises, I am interested in ${product.name}. Please share more details.`)}`;

  return (
    <Layout>
      <section className="product-detail wrap">
        <div className="product-image-main">
          <img src={product.image} alt={product.name} />
        </div>
        <div>
          <p className="detail-label">{product.label}</p>
          <h1>{product.name}</h1>
          <p className="detail-intro">{product.intro}</p>
          <div className="specs">
            {product.specs.map(([label, value]) => (
              <div key={label}>
                <b>{label}</b>
                <span>{value}</span>
              </div>
            ))}
          </div>
          <div className="detail-actions">
            <CTA />
            <a className="btn" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp enquiry</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function CustomManufacturing() {
  return (
    <Layout>
      <PageHero
        crumb="CUSTOM COLLARS & CUFFS"
        eyebrow="Built around your brief"
        title="Custom knitted collars and cuffs, made to <em>your requirement.</em>"
        intro="Bring us a reference, sample or technical sheet. We develop collars and cuffs around colour, rib, size and yarn — nothing else."
      />
      <section className="split wrap">
        <div>
          <Eyebrow>Custom possibilities</Eyebrow>
          <h2>Your collar. Your cuff. Your <em>specification.</em></h2>
          <p>
            Custom development lets you match the collar and cuff to the garment they will finish — look, recovery, colour and hand-feel included.
          </p>
          <Checklist
            items={[
              'Colour and yarn selection for collars and cuffs',
              'Width, length and dimensional specifications',
              'Rib, jacquard, stripe and tipping development',
              'Material composition and GSM',
              'Quantity and packing for trim supply',
              'Reference-based collar and cuff development',
            ]}
          />
          <CTA label="Send your requirement" />
        </div>
        <img src={images.colour} alt="Colour range of knitted collars and cuffs" />
      </section>
      <section className="why wrap">
        <Eyebrow>How to start</Eyebrow>
        <div className="why-heading">
          <h2>Give us the context. We’ll help shape the <em>trim.</em></h2>
          <p>Even if the collar or cuff brief isn’t fully technical yet, a few helpful inputs can get the right conversation started.</p>
        </div>
        <Reasons
          items={[
            ['Share a reference', 'Send a photo, sample, sketch or existing collar or cuff specification.'],
            ['Tell us the garment', 'Let us know whether the trim is for a polo, sweatshirt, uniform or knitwear.'],
            ['Confirm your needs', 'Specify quantities, dimensions, colour and preferred material.'],
            ['Discuss production', 'We’ll take the next step with a clearer collar or cuff requirement.'],
          ]}
        />
      </section>
    </Layout>
  );
}

function Gallery() {
  const gallery = [
    [images.hero, 'KNITTED COLLARS'],
    [images.collar, 'RIBBED POLO COLLAR'],
    [images.cuff, 'KNITTED CUFFS'],
    [images.stripe, 'STRIPE & TIPPING'],
    [images.knit, 'RIB TEXTURE'],
    [images.cuffSleeve, 'CUFF FINISH'],
    [images.whiteCollar, 'CLEAN COLLAR DETAIL'],
    [images.colour, 'COLOUR DEVELOPMENT'],
  ];

  return (
    <Layout>
      <PageHero
        crumb="GALLERY"
        eyebrow="In focus"
        title="Collars, cuffs and the <em>knit that holds them.</em>"
        intro="A look at the knitted collars, cuffs, rib textures and colour work that sit behind our production."
      />
      <section className="gallery-grid wrap">
        {gallery.map(([image, caption]) => (
          <figure key={caption}>
            <img src={image} alt={caption} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </section>
    </Layout>
  );
}

function Contact() {
  const onSubmit = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    event.currentTarget.querySelector('.form-message')?.classList.add('show');
  };

  return (
    <Layout>
      <PageHero
        crumb="CONTACT"
        eyebrow="Let’s talk"
        title="Your next collar or cuff order starts with a <em>conversation.</em>"
        intro="Tell us the collar or cuff you need to source or develop. Our team will get back to you shortly."
      />
      <section className="contact-layout wrap">
        <div className="contact-info">
          <Eyebrow>Swaraj Enterprises</Eyebrow>
          <h2>Visit, call or send us your <em>brief.</em></h2>
          <p>Bipin Shopping Centre, Shop No. 2, 1 & 2 Floor, Govdevi Road, Bhandup West, Mumbai – 400078</p>
          <div className="contact-items">
            <div>
              <span>Phone & WhatsApp</span>
              <a href="tel:+917021143829">+91 70211 43829</a>
            </div>
            <div>
              <span>Email</span>
              <a href="mailto:info@swarajenterprises.in">info@swarajenterprises.in</a>
            </div>
            <div>
              <span>Business hours</span>
              <strong>Mon–Sat / 10:00 AM – 7:00 PM</strong>
            </div>
            <div>
              <span>GSTIN</span>
              <strong>27AGKPD4457E1ZH</strong>
            </div>
          </div>
          <a
            className="text-link"
            href="https://maps.google.com/?q=Bipin+Shopping+Centre+Govdevi+Road+Bhandup+West+Mumbai"
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps <span>↗</span>
          </a>
        </div>
        <form className="enquiry-form" id="enquiry" onSubmit={onSubmit}>
          <Eyebrow>Business enquiry</Eyebrow>
          <h2>Tell us the collar or cuff you need.</h2>
          <p style={{ fontSize: 12, color: '#5b686d' }}>Share specification details so we can respond more effectively.</p>
          <div className="form-grid">
            <Field label="Name" required />
            <Field label="Company name" placeholder="Company / brand" />
            <Field label="Phone number" type="tel" required placeholder="Your phone number" />
            <Field label="WhatsApp number" type="tel" placeholder="If different" />
            <Field label="Email" type="email" required placeholder="you@company.com" />
            <div className="field">
              <label>Product interested in</label>
              <select>
                <option>Knitted Collars</option>
                <option>Knitted Cuffs</option>
                <option>Custom collars & cuffs</option>
              </select>
            </div>
            <Field label="Quantity requirement" placeholder="e.g. 1,000 pieces" />
            <Field label="Reference image" type="file" />
            <div className="field full">
              <label>Requirements / message</label>
              <textarea
                required
                placeholder="Please share material, colours, sizing, rib type, garment application or any other useful details for collars and cuffs."
              />
            </div>
          </div>
          <button className="btn primary" type="submit">Submit enquiry <span>→</span></button>
          <p className="form-message" aria-live="polite">Thank you for your enquiry. Our team will contact you shortly.</p>
        </form>
      </section>
    </Layout>
  );
}

function Field({ label, type = 'text', required, placeholder }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input
        type={type}
        required={required}
        placeholder={placeholder || (type === 'file' ? undefined : `Your ${label.toLowerCase()}`)}
        accept={type === 'file' ? 'image/*' : undefined}
      />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:slug" element={<ProductDetail />} />
      <Route path="/product-detail" element={<Navigate to="/products/ribbed-polo-collars" replace />} />
      <Route path="/tshirt-manufacturing" element={<Navigate to="/products" replace />} />
      <Route path="/custom-manufacturing" element={<CustomManufacturing />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
