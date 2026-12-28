import { useState } from "react";
import { FiAward } from "react-icons/fi";
import CertificateCard from "./CertificateCard";
import PageTitle from "../layout/PageTitle";
import FilterChips from "../layout/FilterChips";
import { chipOptions } from "../../utils/chipOptions";
import Spinner from "../Spinner";
import useCertificates from "../../hooks/useCertificates";
import useSeo from "../../hooks/useSeo";

const Certificates = () => {
  useSeo({
    title: "Certificates",
    description: "Certificates and courses completed by Justine Cua.",
    path: "/certificates",
  });
  const { certificates, loading } = useCertificates();
  const [category, setCategory] = useState(null);

  if (loading) return <Spinner />;

  if (!certificates.length)
    return (
      <div className="tab-content center">
        <div className="empty-icon">
          <FiAward size={22} />
        </div>
        <p className="muted">No certificates yet.</p>
      </div>
    );

  const options = chipOptions(certificates, (c) => c.category);
  const shown = category
    ? certificates.filter((c) => c.category === category)
    : certificates;

  return (
    <div className="tab-content">
      <div className="section-wrap">
        <PageTitle
          light="Certificates"
          count={certificates.length}
        >
          {options.length > 2 && (
            <FilterChips
              options={options}
              value={category}
              onChange={setCategory}
              label="Filter certificates"
            />
          )}
        </PageTitle>

        <div className="cert-grid">
          {shown.map((cert) => (
            <CertificateCard key={cert.id} certificate={cert} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certificates;
