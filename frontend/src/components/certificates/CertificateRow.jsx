function CertificateRow({ certificate }) {
  return (
    <li>
      <a
        href={certificate.file || certificate.url}
        target="_blank"
        rel="noopener noreferrer"
        className="blog-row"
      >
        <span className="blog-row-date">{certificate.date_label}</span>
        <div>
          <h3 className="blog-row-title">{certificate.title}</h3>
          <p className="blog-row-excerpt">{certificate.issuer}</p>
        </div>
      </a>
    </li>
  );
}

export default CertificateRow;
