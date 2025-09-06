import { useEffect, useState } from "react";
import styles from "./Comments.module.scss";
import Button from "../../components/Buttons";

function Comments() {
  const [data, setData] = useState([]);
  const [inputName, setInputName] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [inputComment, setInputComment] = useState("");
  const [listComment, setListComment] = useState([]);

  const fakeTime = [
    "2 giờ trước",
    "1 giờ trước",
    "5 giờ trước",
    "1 ngày trước",
    "2 ngày trước",
  ];

  // Function Support
  const formatText = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setListComment([
      ...listComment,
      {
        email: inputEmail,
        comment: inputComment,
        username: inputName,
        time: new Date(),
      },
    ]);

    setInputName("");
    setInputEmail("");
    setInputComment("");
  };

  const handleInputName = (e) => {
    e.preventDefault();
    setInputName(e.target.value);
  };
  const handleInputEmail = (e) => {
    e.preventDefault();
    setInputEmail(e.target.value);
  };
  const handleInputComment = (e) => {
    e.preventDefault();
    setInputComment(e.target.value);
  };

  useEffect(() => {
    const baseUrl = "https://jsonplaceholder.typicode.com/comments?postId=1";
    const dataApi = fetch(baseUrl).then((response) => response.json());
    dataApi.then((result) => {
      setData(result);
    });
  }, []);

  return (
    <main>
      <h1>Comments PAGE</h1>
      <div className={styles.comment}>
        <form className={styles.commentForm} onSubmit={handleSubmit}>
          <h2 className={styles.commentTitle}>Viết bình luận</h2>

          <div className={styles.commentInputs}>
            <input
              value={inputName}
              type="text"
              placeholder="Tên"
              className={styles.commentInput}
              onInput={handleInputName}
            />
            <input
              value={inputEmail}
              type="email"
              placeholder="Email"
              className={styles.commentInput}
              onInput={handleInputEmail}
            />
          </div>

          <textarea
            value={inputComment}
            placeholder="Viết bình luận..."
            className={styles.commentTextarea}
            onInput={handleInputComment}
          ></textarea>

          <Button type="submit" primary>
            Gửi
          </Button>
        </form>

        <div className={styles.commentList}>
          {/* My Comment */}
          {listComment.map((item) => (
            <div key={item.username} className={styles.commentItem}>
              <img
                src={`https://ui-avatars.com/api/?name=${formatText(
                  item.username
                )}&background=random`}
                alt="avatar"
                className={styles.commentAvatar}
              />
              <div className={styles.commentBody}>
                <div className={styles.commentTime}>vài giây trước</div>
                <div className={styles.commentAuthor}>{item.username}</div>
                <div className={styles.commentEmail}>Email: {item.email}</div>
                <div className={styles.commentContent}>{item.comment}</div>
              </div>
            </div>
          ))}

          {/* API Comment */}
          {data.map((item) => (
            <div key={item.id} className={styles.commentItem}>
              <img
                src={`https://ui-avatars.com/api/?name=${formatText(
                  item.name
                )}&background=random`}
                alt="avatar"
                className={styles.commentAvatar}
              />
              <div className={styles.commentBody}>
                <div className={styles.commentTime}>
                  {fakeTime[item.id - 1]}
                </div>
                <div className={styles.commentAuthor}>
                  {formatText(item.name)}
                </div>
                <div className={styles.commentEmail}>Email: {item.email}</div>
                <div className={styles.commentContent}>{item.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Comments;
