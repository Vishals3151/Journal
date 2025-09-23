import React from 'react';
import { Link } from 'react-router-dom';
import journalsData from './journalsData';
import '../../css/JournalsPage.css';

const JournalsPage = () => {
  return (
    <div className="journals-page">
      {Object.entries(journalsData).map(([category, journals]) => (
        <section key={category} className="journal-section">
          <h2 className="journal-section-title">{category}</h2>
          <div className="journal-grid">
            {journals.map((journal) => (
              <Link
                key={journal.id}
                to={`/journals/${journal.id}`}
                className="journal-card-link"
              >
                <div className="journal-card">
                  <div className="journal-cover">
                    <img src={journal.coverImage} alt={journal.title} />
                  </div>
                  <div className="journal-details">
                    <h3 className="journal-title">{journal.title}</h3>
                    {journal.eISSN && <p>e-ISSN: {journal.eISSN}</p>}
                    {journal.pISSN && <p>p-ISSN: {journal.pISSN}</p>}
                    <p>{journal.details}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default JournalsPage;
