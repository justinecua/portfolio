import { useEffect, useState } from "react";

function useCertificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}certificates/`)
      .then((res) => res.json())
      .then(setCertificates)
      .catch((err) => console.error("Error fetching certificates:", err))
      .finally(() => setLoading(false));
  }, []);

  return { certificates, loading };
}

export default useCertificates;
