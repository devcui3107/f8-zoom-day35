import { useEffect, useState } from "react";
import styles from "./Profile.module.scss";

function Profile() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const baseUrl = "https://jsonplaceholder.typicode.com/users/1";
    const dataApi = fetch(baseUrl).then((response) => response.json());
    dataApi.then((result) => {
      setData(result);
      setLoading(false);
    });
  }, []);
  return (
    <main>
      <h1>Profile PAGE</h1>
      {loading ? (
        <p className={styles.loading}>Loading...</p>
      ) : (
        <div className={styles.profile}>
          <div className={styles.profileImage}>
            <img
              src="https://anhdephd.vn/wp-content/uploads/2022/04/anh-gai-nhat-ban.jpg"
              alt=""
              className={styles.profileImg}
            />
          </div>
          <div className={styles.profileInfo}>
            <h2 className={styles.profileTitle}>{data.name}</h2>
            <dl className={styles.profileDetails}>
              <dt className={styles.profileLabel}>Username</dt>
              <dd className={styles.profileValue}>{data.username}</dd>

              <dt className={styles.profileLabel}>Email</dt>
              <dd className={styles.profileValue}>{data.email}</dd>

              <dt className={styles.profileLabel}>Phone</dt>
              <dd className={styles.profileValue}>{data.phone}</dd>

              <dt className={styles.profileLabel}>Website</dt>
              <dd className={styles.profileValue}>{data.website}</dd>

              <dt className={styles.profileLabel}>Address</dt>
              <dd className={styles.profileValue}>
                {data?.address?.street}, {data?.address?.city}
              </dd>
            </dl>
          </div>
        </div>
      )}
    </main>
  );
}

export default Profile;
