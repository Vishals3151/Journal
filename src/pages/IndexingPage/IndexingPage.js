import React from 'react';
import '../../css/IndexingPage.css'; // Make sure to adjust the path if necessary

const journalData = [
  { sNo: 1, journalCode: 'RTAIA', journalName: 'Recent Trends In Artificial Intelligence & It\'s Applications', eISSN: '2583-4819', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'SJIF', 'I2OR', 'WorldCat'] },
  { sNo: 2, journalCode: 'RRMLCC', journalName: 'Research & Review: Machine Learning and Cloud Computing', eISSN: '2583-4835', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'Scilit', 'SJIF', 'WorldCat', 'I2OR'] },
  { sNo: 3, journalCode: 'JOANNLS', journalName: 'Journal of Artificial Neural Networks and Learning System', eISSN: '3048-6629', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 4, journalCode: 'JOSCCL', journalName: 'Journal of Soft Computing and Computational Intelligence', eISSN: '3048-6610', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 5, journalCode: 'JOFSLD', journalName: 'Journal of Fuzzy Sets and Fuzzy Logic Design', eISSN: '3049-0227', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 6, journalCode: 'JOIDTA', journalName: 'Journal of Intelligent Decision Technologies and Applications', eISSN: '3049-0219', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 7, journalCode: 'JISST', journalName: 'Journal of IoT Security and Smart Technologies', eISSN: '2583-6226', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'Scilit', 'WorldCat'] },
  { sNo: 8, journalCode: 'AIBTIA', journalName: 'Advancement of IoT in Blockchain Technology and its Applications', eISSN: '2583-7826', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'Scilit', 'WorldCat'] },
  { sNo: 9, journalCode: 'JAHNMC', journalName: 'Journal of Ad-hoc Network and Mobile Computing', eISSN: '3048-9180', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 10, journalCode: 'JQSCC', journalName: 'Journal of Sensor and Cloud Computing', eISSN: '3048-9199', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 11, journalCode: 'JIBDSN', journalName: 'Journal of IoT-based Distributed Sensor Networks', eISSN: '3048-9202', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 12, journalCode: 'JFIHC', journalName: 'Journal of Future Internet and Hyperconnectivity', eISSN: '3048-9210', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 13, journalCode: 'IJDTNSS', journalName: 'International Journal of Digital Technology and Network Security System', eISSN: 'Newly Launched', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 14, journalCode: 'IJMCSE', journalName: 'International Journal of Mobile and Cloud Systems Engineering', eISSN: 'Newly Launched', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 15, journalCode: 'JBDTBA', journalName: 'Journal of Big Data Technology and Business Analytics', eISSN: '2583-7834', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'SJIF', 'WorldCat'] },
  { sNo: 16, journalCode: 'JIDSBDM', journalName: 'Journal of Innovations in Data Science and Big Data Management', eISSN: '2583-9845', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 17, journalCode: 'JIKDSIM', journalName: 'Journal of Knowledge in Data Science and Information Management', eISSN: '3048-6602', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 18, journalCode: 'JOIDACS', journalName: 'Journal of Intelligent Data Analysis and Computational Statistics', eISSN: '3048-7080', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 19, journalCode: 'JODEKD', journalName: 'Journal of Data Engineering and Knowledge Discovery', eISSN: '3048-9237', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
  { sNo: 20, journalCode: 'JODBABI', journalName: 'Journal of Big Data Analytics and Business Intelligence', eISSN: '3048-9229', domain: 'Computer Science / IT', indexedIn: ['Google Scholar', 'Crossref', 'WorldCat'] },
];

const IndexingPage = () => {
  return (
    <div className="indexing-page-container">
      <h1 className="indexing-main-title">Indexing</h1>
      <div className="table-responsive">
        <table className="indexing-table">
          <thead>
            <tr>
              <th>S. No.</th>
              <th>Journals Code</th>
              <th>Journals Name</th>
              <th>e-ISSN</th>
              <th>Domain</th>
              <th>Indexed In</th>
            </tr>
          </thead>
          <tbody>
            {journalData.map((journal) => (
              <tr key={journal.sNo}>
                <td>{journal.sNo}</td>
                <td>{journal.journalCode}</td>
                <td>{journal.journalName}</td>
                <td>{journal.eISSN}</td>
                <td>{journal.domain}</td>
                <td>
                  {journal.indexedIn.map((item, index) => (
                    <React.Fragment key={index}>
                      <a href="#" target="_blank" rel="noopener noreferrer">{item}</a>
                      {index < journal.indexedIn.length - 1 && ', '}
                    </React.Fragment>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IndexingPage;