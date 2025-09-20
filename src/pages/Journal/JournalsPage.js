import React from 'react';
import journalsData from './journalsData'; // Import your data
import '../../css/JournalsPage.css'; // Import the CSS file

const JournalsPage = () => {
  return (
    <div className="journals-page">
      {Object.entries(journalsData).map(([category, journals]) => (
        <section key={category} className="journal-section">
          <h2 className="journal-section-title">{category}</h2>
          <div className="journal-grid">
            {journals.map((journal) => (
              <div key={journal.id} className="journal-card">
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
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default JournalsPage;