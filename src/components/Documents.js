import React from 'react';
import './Documents.css';

const Documents = () => {
  const documents = [
    {
      id: 1,
      title: "वार्षिक अहवाल सन 2021-2022",
      url: "https://gskpatoda.in/wp-content/uploads/2023/01/VARSHIK-AHAVAL-2021-2022.pdf",
      filesize: "144 kB",
      type: "PDF"
    },
    {
      id: 2,
      title: "वार्षिक अहवाल सन 2020-2021",
      url: "https://gskpatoda.in/wp-content/uploads/2023/01/VARSHIK-AHAVAL-2020-2021.pdf",
      filesize: "141 kB",
      type: "PDF"
    },
    {
      id: 3,
      title: "गांवाची माहिती 2023",
      url: "http://gskpatoda.in/wp-content/uploads/2023/01/गांवाची-माहिती..pdf",
      filesize: "144 kB",
      type: "PDF"
    },
    {
      id: 4,
      title: "GSP पाटोदा माहीती पुस्तिका 2022",
      url: "http://gskpatoda.in/wp-content/uploads/2022/12/CCF_0001110.pdf",
      filesize: "3 MB",
      type: "PDF"
    }
  ];

  return (
    <div className="widget documents">
      <h3 className="widget-title">
        <i className="widget-ico">📄</i>
        Documents
      </h3>
      <div className="widget-content">
        <ul className="document-list">
          {documents.map((doc) => (
            <li key={doc.id} className="document">
              <div className="document-inner">
                <div className="document-icon" title="PDF File">
                  📄
                </div>
                <h4 className="document-title">
                  <a href={doc.url} target="_blank" rel="noopener noreferrer">
                    {doc.title}
                  </a>
                  <span className="document-filesize">({doc.filesize})</span>
                </h4>
              </div>
            </li>
          ))}
        </ul>
        <p className="show-all-btn">
          <a href="/documents/">See All Documents</a>
        </p>
      </div>
    </div>
  );
};

export default Documents;

