import React from "react";
import { useParams } from "react-router-dom";
import journalsData from "./journalsData";
import "../../css/JournalDetailPage.css";

const JournalDetailPage = () => {
  const { id } = useParams();

  // Find journal by ID
  const journal = Object.values(journalsData)
    .flat()
    .find((j) => j.id === id);

  if (!journal) {
    return <h2 style={{ textAlign: "center" }}>Journal not found</h2>;
  }

  return (
    <div className="journal-detail-container">
      <div className="journal-detail-card">
        {/* Left Section */}
        <div className="journal-left">
          <p><b>e-ISSN:</b> {journal.eISSN}</p>
          <img
            src={journal.coverImage}
            alt={journal.title}
            className="journal-cover-large"
          />
          <button className="submit-btn">ONLINE SUBMISSION</button>
          <p className="email-text">
            OR <br />
            mail your articles at <br />
            <a href={`mailto:${journal.email}`}>{journal.email}</a>
          </p>
        </div>

        {/* Right Section */}
        <div className="journal-right">
          <h1 className="journal-title">{journal.title}</h1>

          {/* Light Blue Buttons */}
          <div className="journal-buttons">
            <button>Editorial Team</button>
            <button>Current</button>
            <button>Archives 1</button>
            <button>Archives 2</button>
            <button>Author Guidelines</button>
            <button>Editor Guidelines</button>
            <button>Login</button>
            <button>Register</button>
          </div>

          {/* Journal Description */}
          <p className="journal-desc">{journal.description}</p>

          {/* Journal Particulars Table */}
          <div className="journal-particulars">
            <h3>Journal Particulars</h3>
            <table>
              <tbody>
                <tr><td><b>Title</b></td><td>{journal.title}</td></tr>
                <tr><td><b>Frequency</b></td><td>{journal.frequency}</td></tr>
                <tr><td><b>e-ISSN</b></td><td>{journal.eISSN}</td></tr>
                <tr><td><b>Publisher</b></td><td>{journal.publisher}</td></tr>
                <tr><td><b>Chief Editor</b></td><td>{journal.chiefEditor}</td></tr>
                <tr><td><b>Copyright</b></td><td>{journal.copyright}</td></tr>
                <tr><td><b>Starting year</b></td><td>{journal.startingYear}</td></tr>
                <tr><td><b>Subject</b></td><td>{journal.subject}</td></tr>
                <tr><td><b>Language</b></td><td>{journal.language}</td></tr>
                <tr><td><b>Publication format</b></td><td>{journal.publicationFormat}</td></tr>
                <tr><td><b>Email Id</b></td><td>{journal.email}</td></tr>
                <tr><td><b>Mobile No.</b></td><td>{journal.mobile}</td></tr>
                <tr><td><b>Readership</b></td><td>{journal.readership}</td></tr>
                <tr>
                  <td><b>Website</b></td>
                  <td><a href={journal.website} target="_blank" rel="noreferrer">{journal.website}</a></td>
                </tr>
                <tr><td><b>Indexed in</b></td><td>{journal.indexed}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalDetailPage;
