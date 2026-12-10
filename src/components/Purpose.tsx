
import React from 'react';
import { BookOpen, Quote } from 'lucide-react';

const references = [
  {
    reference: 'The Quran, Surah Al-Baqarah — 2:168',
    type: 'Halal consumption',
    arabic: 'يَا أَيُّهَا النَّاسُ كُلُوا مِمَّا فِي الْأَرْضِ حَلَالًا طَيِّبًا',
    translation: '“Eat from what is lawful and good on the earth”',
    translationBy: 'Translation: Dr. Mustafa Khattab',
  },
  {
    reference: 'The Quran, Surah An-Nisa — 4:29',
    type: 'Lawful wealth',
    arabic:
      'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ إِلَّا أَنْ تَكُونَ تِجَارَةً عَنْ تَرَاضٍ مِنْكُمْ',
    translation: '“Do not devour one another’s wealth illegally, but rather trade by mutual consent.”',
    translationBy: 'Translation: Dr. Mustafa Khattab',
  },
  {
    reference: 'The Prophet Muhammad ﷺ said · Narrated by Abu Huraira · Sahih al-Bukhari 2059',
    type: 'Hadith · The source of our earnings',
    arabic: null,
    translation: '“A time will come when one will not care how one gains one’s money, legally or illegally.”',
    translationBy: 'English translation: Dr. M. Muhsin Khan',
  },
];

export const Purpose: React.FC = () => (
  <section id="purpose" className="purpose-section">
    <div className="purpose-container">
      <header className="purpose-header">
        <span className="purpose-eyebrow">Why We Built Amanah Careers</span>
        <h2>Your Career. Your Livelihood. Your Values.</h2>

        <div className="purpose-introduction">
          <p>
            For many Muslim professionals, a career is not only about salary, designation or professional growth. It is also about earning a halal livelihood.
          </p>

          <p>
            Understanding a company&apos;s activities, evaluating job responsibilities and finding suitable opportunities can be challenging, particularly while managing an existing career.
          </p>

          <p>
            We built Amanah Careers to make this journey more informed, structured and manageable.
          </p>
        </div>
      </header>

      <div className="purpose-references" aria-label="Islamic foundations">
        {references.map((reference) => (
          <article className="purpose-reference" key={reference.reference}>
            <div className="purpose-reference-type">
              <span className="purpose-reference-icon" aria-hidden="true">
                {reference.arabic ? <BookOpen size={17} /> : <Quote size={17} />}
              </span>
              <span>{reference.type}</span>
            </div>

            {reference.arabic && (
              <p className="purpose-arabic" lang="ar" dir="rtl">
                {reference.arabic}
              </p>
            )}

            {!reference.arabic && (
              <div className="purpose-citation">
                <span>{reference.reference}</span>
              </div>
            )}

            <blockquote>{reference.translation}</blockquote>

            <div className="purpose-citation">
              {reference.arabic && (
                <span>{reference.reference}</span>
              )}
              <span>{reference.translationBy}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="purpose-welcome">
        <h3>Rooted in Islamic Principles. Open to Everyone.</h3>
        <p>
          While our purpose is inspired by Islam, our services welcome professionals from every faith, background and community.
        </p>
      </div>
    </div>
  </section>
);
