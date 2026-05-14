import { useState } from 'react';
import Navbar from '../../components/WeekendUX/Navbar';
import Footer from '../../components/WeekendUX/Footer';

const faqs = [
  {
    id: 1,
    question: 'How do I access my certificates after completion?',
    answer:
      'Once you complete a course, your certificate is automatically generated in your dashboard under "My Certificates". Download as PDF or share to LinkedIn.',
  },
  {
    id: 2,
    question: 'Can I get a refund if I am not satisfied with a course?',
    answer:
      'Yes! We offer a 30-day money-back guarantee on all courses. Contact support within 30 days of purchase for a full refund.',
  },
  {
    id: 3,
    question: 'Are the courses self-paced or do they have deadlines?',
    answer:
      'All courses are fully self-paced with no deadlines. You have lifetime access including all future updates.',
  },
  {
    id: 4,
    question: 'How many devices can I use to access my account?',
    answer:
      'You can access your account on up to 3 devices simultaneously. Progress syncs automatically across all devices.',
  },
  {
    id: 5,
    question: 'Do you offer corporate or team training packages?',
    answer:
      'Yes! We offer custom corporate packages for teams of 5 or more, including bulk discounts, a dedicated account manager, and custom learning paths.',
  },
];

function FAQ() {
  const [openId, setOpenId] = useState(1);
  const [search, setSearch] = useState('');

  const filtered = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <div>
      <Navbar />
      <main>
        <header>
          <span>SUPPORT CENTER</span>
          <h1>Frequently Asked Questions</h1>
          <p>Browse common questions or reach out to our support team directly.</p>
          <label htmlFor="faq-search">Search</label>
          <input
            id="faq-search"
            type="search"
            placeholder="Search for answers (e.g. billing, certificates, course access)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </header>

        <section aria-label="FAQ accordion">
          {filtered.length === 0 && <p>No results found for "{search}".</p>}
          {filtered.map((faq) => (
            <article key={faq.id}>
              <h2>
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={openId === faq.id}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  {faq.question} <span>{openId === faq.id ? '−' : '+'}</span>
                </button>
              </h2>
              {openId === faq.id && (
                <div id={`faq-answer-${faq.id}`} role="region">
                  <p>{faq.answer}</p>
                </div>
              )}
            </article>
          ))}
        </section>

        <section>
          <h2>Still have questions?</h2>
          <p>Our support team responds within 2 business hours, Monday–Friday 9am–6pm.</p>
          <a href="/contact">Contact Support</a>
          <button type="button">Live Chat</button>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default FAQ;
