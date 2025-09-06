import { useEffect, useState } from "react";
import styles from "./Product.module.scss";
import Button from "../../components/Buttons";

function Products() {
  const [data, setData] = useState([]);
  const [productModal, setProductModal] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function Support
  const formatText = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const openModal = (prod) => {
    setProductModal(prod);
  };

  const closeModel = () => {
    setProductModal(null);
  };

  useEffect(() => {
    const baseUrl = "https://jsonplaceholder.typicode.com/posts?_limit=12";
    const dataApi = fetch(baseUrl).then((response) => response.json());
    dataApi.then((result) => {
      setData(result);
      setLoading(false);
    });
  }, []);

  return (
    <main>
      <h1>Products PAGE</h1>
      {loading ? (
        <p className={styles.loading}>Loading...</p>
      ) : (
        <div className={styles.products}>
          {data.map((prod) => (
            <div key={prod.id} className={styles.product}>
              <dl className={styles.productRow}>
                <dt className={styles.productLabel}>ID</dt>
                <dd className={styles.productValue}>{prod.id}</dd>
              </dl>

              <h2 className={styles.productTitle}>{prod.title}</h2>
              <p className={styles.productDesc}>{formatText(prod.body)}</p>
              <Button onClick={() => openModal(prod)} bordered>
                Xem chi tiết
              </Button>
            </div>
          ))}
        </div>
      )}

      {productModal && (
        <div className={styles.modal}>
          <div className={styles.modalOverlay}></div>
          <div className={styles.modalContent}>
            <div className={styles.modalInfo}>
              <h2 className={styles.modalTitle}>
                {formatText(productModal.title)}
              </h2>
              <p className={styles.modalDesc}>
                {formatText(productModal.body)}
              </p>
            </div>
            <div className={styles.modalCtrl}>
              <Button onClick={closeModel} primary>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Products;
